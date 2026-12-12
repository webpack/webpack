## tokenizes: tokens

```
enter:list-unordered[0,37] enter:list-item[0,37] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,36] enter:data[2,5] exit:data[2,5] enter:data[5,18] exit:data[5,18] enter:data[18,36] exit:data[18,36] exit:chunk-text[2,36] exit:list-item[0,37] exit:list-unordered[0,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:paragraph[38,73] enter:chunk-text[38,72] enter:data[38,72] exit:data[38,72] exit:chunk-text[38,72] exit:paragraph[38,73] enter:line-ending-blank[73,74] exit:line-ending-blank[73,74] enter:paragraph[74,102] enter:chunk-text[74,101] enter:data[74,82] exit:data[74,82] enter:data[82,94] exit:data[82,94] enter:data[94,101] exit:data[94,101] exit:chunk-text[74,101] exit:paragraph[74,102] enter:line-ending-blank[102,103] exit:line-ending-blank[102,103] enter:paragraph[103,133] enter:chunk-text[103,132] enter:data[103,132] exit:data[103,132] exit:chunk-text[103,132] exit:paragraph[103,133] enter:line-ending-blank[133,134] exit:line-ending-blank[133,134] enter:atx-heading[134,150] enter:atx-heading-sequence[134,136] exit:atx-heading-sequence[134,136] enter:atx-heading-text[137,149] enter:chunk-text[137,149] enter:data[137,149] exit:data[137,149] exit:chunk-text[137,149] exit:atx-heading-text[137,149] exit:atx-heading[134,150] enter:paragraph[150,224] enter:chunk-text[150,223] enter:data[150,152] exit:data[150,152] enter:data[152,223] exit:data[152,223] exit:chunk-text[150,223] exit:paragraph[150,224] enter:line-ending-blank[224,225] exit:line-ending-blank[224,225] enter:paragraph[225,492] enter:chunk-text[225,491] enter:data[225,265] exit:data[225,265] enter:data[265,301] exit:data[265,301] enter:data[301,360] exit:data[301,360] enter:data[360,413] exit:data[360,413] enter:data[413,441] exit:data[413,441] enter:data[441,491] exit:data[441,491] exit:chunk-text[225,491] exit:paragraph[225,492] end=492
```

## parses: tree

```
Root[0,492]
  children[0]: List[0,37]
    children: ListItem[0,37]
      children: Paragraph[2,37]
        children[0]: Text[2,5] value="see"
        children[1]: LinkReference[5,36] name="master-linktofoo" value="master-LinkToFoo"
          children: Text[6,17] value="Link to Foo"
  children[1]: Definition[38,73] name="master-linktofoo" value="master-LinkToFoo" url[58,72]
  children[2]: Paragraph[74,102]
    children[0]: Text[74,82] value="Bla bla "
    children[1]: LinkReference[82,96] name="pascalcase" value="PascalCase"
      children: Text[83,93] value="PascalCase"
    children[2]: Text[96,101] value=" bla."
  children[3]: Definition[103,133] name="pascalcase" value="PascalCase" url[117,132]
  children[4]: Heading[134,150] value=2
    children: Text[137,149] value="[Unreleased]"
  children[5]: Paragraph[150,224]
    children[0]: Text[150,151] value="…"
    children[1]: Text[151,152] value="\n"
    children[2]: Text[152,223] value="[Unreleased]: https://github.com/username/project/compare/v1.0.0...HEAD"
  children[6]: Definition[225,265] name="darktable" value="darktable" url[238,264]
  children[7]: Definition[265,301] name="js;dr" value="js;dr" url[274,300]
  children[8]: Definition[301,360] name="linuxfest northwest" value="LinuxFest Northwest" url[324,359]
  children[9]: Definition[360,413] name="openstreetmap" value="OpenStreetMap" url[377,412]
  children[10]: Definition[413,441] name="seagl" value="SeaGL" url[422,440]
  children[11]: Definition[441,492] name="ublock origin" value="uBlock Origin" url[458,491]
```

## prints {"mode":"beautify"}: code

```
- see[Link to Foo][master-LinkToFoo]

[master-LinkToFoo]: http://foo.com

Bla bla [PascalCase][] bla.

[PascalCase]: ./PascalCase.md

## [Unreleased]

…
[Unreleased]: https://github.com/username/project/compare/v1.0.0...HEAD

[darktable]: https://www.darktable.org/

[js;dr]: https://indieweb.org/js;dr

[LinuxFest Northwest]: https://www.linuxfestnorthwest.org/

[OpenStreetMap]: https://www.openstreetmap.org/about

[SeaGL]: https://seagl.org/

[uBlock Origin]: https://github.com/gorhill/uBlock
```

## prints {"mode":"copy"}: code

```
- see[Link to Foo][master-LinkToFoo]

[master-LinkToFoo]: http://foo.com

Bla bla [PascalCase][] bla.

[PascalCase]: ./PascalCase.md

## [Unreleased]
…
[Unreleased]: https://github.com/username/project/compare/v1.0.0...HEAD

[darktable]: https://www.darktable.org/
[js;dr]: https://indieweb.org/js;dr
[LinuxFest Northwest]: https://www.linuxfestnorthwest.org/
[OpenStreetMap]: https://www.openstreetmap.org/about
[SeaGL]: https://seagl.org/
[uBlock Origin]: https://github.com/gorhill/uBlock

```
