package beans;

public class Song {

    private Long id;
    private String naziv;
    private String izvodjac;
    private String album;
    private Integer godina;
    private String zanr;

    public Song() {}

    public Song(Long id, String naziv, String izvodjac,
                String album, Integer godina, String zanr) {
        this.id = id;
        this.naziv = naziv;
        this.izvodjac = izvodjac;
        this.album = album;
        this.godina = godina;
        this.zanr = zanr;
    }

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getNaziv() {
		return naziv;
	}

	public void setNaziv(String naziv) {
		this.naziv = naziv;
	}

	public String getIzvodjac() {
		return izvodjac;
	}

	public void setIzvodjac(String izvodjac) {
		this.izvodjac = izvodjac;
	}

	public String getAlbum() {
		return album;
	}

	public void setAlbum(String album) {
		this.album = album;
	}

	public Integer getGodina() {
		return godina;
	}

	public void setGodina(Integer godina) {
		this.godina = godina;
	}

	public String getZanr() {
		return zanr;
	}

	public void setZanr(String zanr) {
		this.zanr = zanr;
	}

}
