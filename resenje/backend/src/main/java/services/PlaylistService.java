package services;

import javax.annotation.PostConstruct;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import javax.ws.rs.DELETE;
import javax.ws.rs.GET;
import javax.ws.rs.POST;
import javax.ws.rs.PUT;
import javax.ws.rs.Path;
import javax.ws.rs.PathParam;
import javax.ws.rs.Produces;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;

import beans.Playlist;
import beans.Song;
import beans.User;
import dao.PlaylistDAO;

@Path("/playlists")
public class PlaylistService {

    @Context
    ServletContext ctx;

    public PlaylistService() {}

    @PostConstruct
    public void init() {
        if (ctx.getAttribute("playlistDAO") == null) {
            String contextPath = ctx.getRealPath("");
            ctx.setAttribute("playlistDAO", new PlaylistDAO(contextPath));
        }
    }

    private User currentUser(HttpServletRequest request) {
        return (User) request.getSession().getAttribute("user");
    }

    private PlaylistDAO dao() {
        return (PlaylistDAO) ctx.getAttribute("playlistDAO");
    }

    // Playlists

    @GET
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAll(@Context HttpServletRequest request) {
        if (currentUser(request) == null)
            return Response.status(401).entity("Not logged in").build();
        return Response.ok(dao().findAll()).build();
    }

    @GET
    @Path("/{id}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response getOne(@PathParam("id") Long id, @Context HttpServletRequest request) {
        if (currentUser(request) == null)
            return Response.status(401).entity("Not logged in").build();
        Playlist p = dao().findById(id);
        if (p == null) return Response.status(404).entity("Not found").build();
        return Response.ok(p).build();
    }

    @POST
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response create(Playlist playlist, @Context HttpServletRequest request) {
        User user = currentUser(request);
        if (user == null) return Response.status(401).entity("Not logged in").build();
        playlist.setOwnerUsername(user.getUsername());
        Playlist saved = dao().save(playlist);
        if (saved == null) return Response.status(409).entity("Plejlista sa tim imenom već postoji.").build();
        return Response.ok(saved).build();
    }

    @DELETE
    @Path("/{id}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response delete(@PathParam("id") Long id, @Context HttpServletRequest request) {
        User user = currentUser(request);
        if (user == null) return Response.status(401).entity("Not logged in").build();
        boolean deleted = dao().delete(id, user.getUsername());
        if (!deleted) return Response.status(403).entity("Not your playlist or not found").build();
        return Response.ok(true).build();
    }

    // Songs

    @GET
    @Path("/{playlistId}/songs/{songId}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response getSong(@PathParam("playlistId") Long playlistId,
                            @PathParam("songId") Long songId,
                            @Context HttpServletRequest request) {
        User user = currentUser(request);
        if (user == null) return Response.status(401).entity("Not logged in").build();
        Playlist p = dao().findById(playlistId);
        if (p == null) return Response.status(404).entity("Playlist not found").build();
        if (!p.getOwnerUsername().equals(user.getUsername()))
            return Response.status(403).entity("Not your playlist").build();
        Song s = dao().findSong(playlistId, songId);
        if (s == null) return Response.status(404).entity("Song not found").build();
        return Response.ok(s).build();
    }

    @POST
    @Path("/{playlistId}/songs")
    @Produces(MediaType.APPLICATION_JSON)
    public Response addSong(@PathParam("playlistId") Long playlistId,
                            Song song,
                            @Context HttpServletRequest request) {
        User user = currentUser(request);
        if (user == null) return Response.status(401).entity("Not logged in").build();
        Song saved = dao().addSong(playlistId, song, user.getUsername());
        if (saved == null) return Response.status(409).entity("Pesma sa tim nazivom već postoji u plejlisti.").build();
        return Response.ok(saved).build();
    }

    @PUT
    @Path("/{playlistId}/songs/{songId}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateSong(@PathParam("playlistId") Long playlistId,
                               @PathParam("songId") Long songId,
                               Song song,
                               @Context HttpServletRequest request) {
        User user = currentUser(request);
        if (user == null) return Response.status(401).entity("Not logged in").build();
        Song updated = dao().updateSong(playlistId, songId, song, user.getUsername());
        if (updated == null) return Response.status(409).entity("Pesma sa tim nazivom već postoji u plejlisti.").build();
        return Response.ok(updated).build();
    }

    @DELETE
    @Path("/{playlistId}/songs/{songId}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response deleteSong(@PathParam("playlistId") Long playlistId,
                               @PathParam("songId") Long songId,
                               @Context HttpServletRequest request) {
        User user = currentUser(request);
        if (user == null) return Response.status(401).entity("Not logged in").build();
        boolean deleted = dao().deleteSong(playlistId, songId, user.getUsername());
        if (!deleted) return Response.status(403).entity("Not your playlist or not found").build();
        return Response.ok(true).build();
    }
}