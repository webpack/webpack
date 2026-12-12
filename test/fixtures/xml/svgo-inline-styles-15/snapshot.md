## tokenizes: tokens

```
comment[0,37|2,35|0,2]<? text[37,38] attr[43,50|52,61|51,52|61,62]" attr[63,70|72,75|71,72|75,76]" attr[77,82|84,110|83,84|110,111]" attr[112,123|125,153|124,125|153,154]" open[38,155|39,42] text[155,160] attr[166,171|173,201|172,173|201,202]" open[160,203|161,165] text[203,212] attr[219,223|225,233|224,225|233,234]" open[212,235|213,218] text[235,3546] close[3546,3554|3548,3553] text[3554,3559] close[3559,3566|3561,3565] text[3566,3571] attr[3574,3576|3578,3593|3577,3578|3593,3594]" open[3571,3595|3572,3573] text[3595,3604] attr[3610,3611|3613,3620|3612,3613|3620,3621]" open[3604,3623|3605,3609|3621,3622]/ text[3623,3628] close[3628,3632|3630,3631] text[3632,3633] close[3633,3639|3635,3638] text[3639,3640] end=3640
```

## parses: tree

```
Document[0,3640]
  childNodes[0]: ProcessingInstruction[0,37] name="xml" value="version=\"1.0\" standalone=\"no\""
  childNodes[1]: Element[38,3639] name="svg" name[39,42] content[155,3633] startTag[38,155] endTag[3633,3639]
    attributes[0]: Attribute[43,62] name="viewBox" value="0 0 24 24" name[43,50] value[52,61]
    attributes[1]: Attribute[63,76] name="version" value="1.1" name[63,70] value[72,75]
    attributes[2]: Attribute[77,111] name="xmlns" value="http://www.w3.org/2000/svg" name[77,82] value[84,110]
    attributes[3]: Attribute[112,154] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[112,123] value[125,153]
    childNodes[0]: Text[155,160] value="\n    "
    childNodes[1]: Element[160,3566] name="defs" name[161,165] content[203,3559] startTag[160,203] endTag[3559,3566]
      attributes: Attribute[166,202] name="xmlns" value="http://www.w3.org/1999/xhtml" name[166,171] value[173,201]
      childNodes[0]: Text[203,212] value="\n        "
      childNodes[1]: Element[212,3554] name="style" name[213,218] content[235,3546] startTag[212,235] endTag[3546,3554]
        attributes: Attribute[219,234] name="type" value="text/css" name[219,223] value[225,233]
        childNodes: Text[235,3546] value="\n            html /deep/ [layout][horizontal], html /deep/ [layout][vertical] { display: flex; }\n            html /deep/ [layout][horizontal][inline], html /deep/ [layout][vertical][inline] { display: inline-flex; }\n            html /deep/ [layout][horizontal] { flex-direction: row; }\n            html /deep/ [layout][horizontal][reverse] { flex-direction: row-reverse; }\n            html /deep/ [layout][vertical] { flex-direction: column; }\n            html /deep/ [layout][vertical][reverse] { flex-direction: column-reverse; }\n            html /deep/ [layout][wrap] { flex-wrap: wrap; }\n            html /deep/ [layout][wrap-reverse] { flex-wrap: wrap-reverse; }\n            html /deep/ [flex] { flex: 1 1 0px; }\n            html /deep/ [flex][auto] { flex: 1 1 auto; }\n            html /deep/ [flex][none] { flex: 0 0 auto; }\n            html /deep/ [flex][one] { flex: 1 1 0px; }\n            html /deep/ [flex][two] { flex: 2 1 0px; }\n            html /deep/ [flex][three] { flex: 3 1 0px; }\n            html /deep/ [flex][four] { flex: 4 1 0px; }\n            html /deep/ [flex][five] { flex: 5 1 0px; }\n            html /deep/ [flex][six] { flex: 6 1 0px; }\n            html /deep/ [flex][seven] { flex: 7 1 0px; }\n            html /deep/ [flex][eight] { flex: 8 1 0px; }\n            html /deep/ [flex][nine] { flex: 9 1 0px; }\n            html /deep/ [flex][ten] { flex: 10 1 0px; }\n            html /deep/ [flex][eleven] { flex: 11 1 0px; }\n            html /deep/ [flex][twelve] { flex: 12 1 0px; }\n            html /deep/ [layout][start] { align-items: flex-start; }\n            html /deep/ [layout][center] { align-items: center; }\n            html /deep/ [layout][end] { align-items: flex-end; }\n            html /deep/ [layout][start-justified] { justify-content: flex-start; }\n            html /deep/ [layout][center-justified] { justify-content: center; }\n            html /deep/ [layout][end-justified] { justify-content: flex-end; }\n            html /deep/ [layout][around-justified] { justify-content: space-around; }\n            html /deep/ [layout][justified] { justify-content: space-between; }\n            html /deep/ [self-start] { align-self: flex-start; }\n            html /deep/ [self-center] { align-self: center; }\n            html /deep/ [self-end] { align-self: flex-end; }\n            html /deep/ [self-stretch] { align-self: stretch; }\n            html /deep/ [block] { display: block; }\n            html /deep/ [hidden] { display: none !important; }\n            html /deep/ [relative] { position: relative; }\n            html /deep/ [fit] { position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; }\n            body[fullbleed] { margin: 0px; height: 100vh; }\n            html /deep/ [segment], html /deep/ segment { display: block; position: relative; box-sizing: border-box; margin: 1em 0.5em; padding: 1em; -webkit-box-shadow: rgba(0, 0, 0, 0.0980392) 0px 0px 0px 1px; box-shadow: rgba(0, 0, 0, 0.0980392) 0px 0px 0px 1px; border-top-left-radius: 5px; border-top-right-radius: 5px; border-bottom-right-radius: 5px; border-bottom-left-radius: 5px; background-color: white; }\n            html /deep/ core-icon { display: inline-block; vertical-align: middle; background-repeat: no-repeat; }\n            html /deep/ core-icon[size=\"\"] { position: relative; }\n        "
      childNodes[2]: Text[3554,3559] value="\n    "
    childNodes[2]: Text[3566,3571] value="\n    "
    childNodes[3]: Element[3571,3632] name="g" name[3572,3573] content[3595,3628] startTag[3571,3595] endTag[3628,3632]
      attributes: Attribute[3574,3594] name="id" value="airplanemode-on" name[3574,3576] value[3578,3593]
      childNodes[0]: Text[3595,3604] value="\n        "
      childNodes[1]: Element[3604,3623] name="path" selfClosing name[3605,3609] content[3623,3623] startTag[3604,3623]
        attributes: Attribute[3610,3621] name="d" value="M10.2,9" name[3610,3611] value[3613,3620]
      childNodes[2]: Text[3623,3628] value="\n    "
    childNodes[4]: Text[3632,3633] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" standalone="no"?><svg
  viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink"
>
    <defs xmlns="http://www.w3.org/1999/xhtml">
        <style type="text/css">
            html /deep/ [layout][horizontal], html /deep/ [layout][vertical] { display: flex; }
            html /deep/ [layout][horizontal][inline], html /deep/ [layout][vertical][inline] { display: inline-flex; }
            html /deep/ [layout][horizontal] { flex-direction: row; }
            html /deep/ [layout][horizontal][reverse] { flex-direction: row-reverse; }
            html /deep/ [layout][vertical] { flex-direction: column; }
            html /deep/ [layout][vertical][reverse] { flex-direction: column-reverse; }
            html /deep/ [layout][wrap] { flex-wrap: wrap; }
            html /deep/ [layout][wrap-reverse] { flex-wrap: wrap-reverse; }
            html /deep/ [flex] { flex: 1 1 0px; }
            html /deep/ [flex][auto] { flex: 1 1 auto; }
            html /deep/ [flex][none] { flex: 0 0 auto; }
            html /deep/ [flex][one] { flex: 1 1 0px; }
            html /deep/ [flex][two] { flex: 2 1 0px; }
            html /deep/ [flex][three] { flex: 3 1 0px; }
            html /deep/ [flex][four] { flex: 4 1 0px; }
            html /deep/ [flex][five] { flex: 5 1 0px; }
            html /deep/ [flex][six] { flex: 6 1 0px; }
            html /deep/ [flex][seven] { flex: 7 1 0px; }
            html /deep/ [flex][eight] { flex: 8 1 0px; }
            html /deep/ [flex][nine] { flex: 9 1 0px; }
            html /deep/ [flex][ten] { flex: 10 1 0px; }
            html /deep/ [flex][eleven] { flex: 11 1 0px; }
            html /deep/ [flex][twelve] { flex: 12 1 0px; }
            html /deep/ [layout][start] { align-items: flex-start; }
            html /deep/ [layout][center] { align-items: center; }
            html /deep/ [layout][end] { align-items: flex-end; }
            html /deep/ [layout][start-justified] { justify-content: flex-start; }
            html /deep/ [layout][center-justified] { justify-content: center; }
            html /deep/ [layout][end-justified] { justify-content: flex-end; }
            html /deep/ [layout][around-justified] { justify-content: space-around; }
            html /deep/ [layout][justified] { justify-content: space-between; }
            html /deep/ [self-start] { align-self: flex-start; }
            html /deep/ [self-center] { align-self: center; }
            html /deep/ [self-end] { align-self: flex-end; }
            html /deep/ [self-stretch] { align-self: stretch; }
            html /deep/ [block] { display: block; }
            html /deep/ [hidden] { display: none !important; }
            html /deep/ [relative] { position: relative; }
            html /deep/ [fit] { position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; }
            body[fullbleed] { margin: 0px; height: 100vh; }
            html /deep/ [segment], html /deep/ segment { display: block; position: relative; box-sizing: border-box; margin: 1em 0.5em; padding: 1em; -webkit-box-shadow: rgba(0, 0, 0, 0.0980392) 0px 0px 0px 1px; box-shadow: rgba(0, 0, 0, 0.0980392) 0px 0px 0px 1px; border-top-left-radius: 5px; border-top-right-radius: 5px; border-bottom-right-radius: 5px; border-bottom-left-radius: 5px; background-color: white; }
            html /deep/ core-icon { display: inline-block; vertical-align: middle; background-repeat: no-repeat; }
            html /deep/ core-icon[size=""] { position: relative; }
        </style>
    </defs>
    <g id="airplanemode-on">
        <path d="M10.2,9"/>
    </g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <defs xmlns="http://www.w3.org/1999/xhtml">
        <style type="text/css">
            html /deep/ [layout][horizontal], html /deep/ [layout][vertical] { display: flex; }
            html /deep/ [layout][horizontal][inline], html /deep/ [layout][vertical][inline] { display: inline-flex; }
            html /deep/ [layout][horizontal] { flex-direction: row; }
            html /deep/ [layout][horizontal][reverse] { flex-direction: row-reverse; }
            html /deep/ [layout][vertical] { flex-direction: column; }
            html /deep/ [layout][vertical][reverse] { flex-direction: column-reverse; }
            html /deep/ [layout][wrap] { flex-wrap: wrap; }
            html /deep/ [layout][wrap-reverse] { flex-wrap: wrap-reverse; }
            html /deep/ [flex] { flex: 1 1 0px; }
            html /deep/ [flex][auto] { flex: 1 1 auto; }
            html /deep/ [flex][none] { flex: 0 0 auto; }
            html /deep/ [flex][one] { flex: 1 1 0px; }
            html /deep/ [flex][two] { flex: 2 1 0px; }
            html /deep/ [flex][three] { flex: 3 1 0px; }
            html /deep/ [flex][four] { flex: 4 1 0px; }
            html /deep/ [flex][five] { flex: 5 1 0px; }
            html /deep/ [flex][six] { flex: 6 1 0px; }
            html /deep/ [flex][seven] { flex: 7 1 0px; }
            html /deep/ [flex][eight] { flex: 8 1 0px; }
            html /deep/ [flex][nine] { flex: 9 1 0px; }
            html /deep/ [flex][ten] { flex: 10 1 0px; }
            html /deep/ [flex][eleven] { flex: 11 1 0px; }
            html /deep/ [flex][twelve] { flex: 12 1 0px; }
            html /deep/ [layout][start] { align-items: flex-start; }
            html /deep/ [layout][center] { align-items: center; }
            html /deep/ [layout][end] { align-items: flex-end; }
            html /deep/ [layout][start-justified] { justify-content: flex-start; }
            html /deep/ [layout][center-justified] { justify-content: center; }
            html /deep/ [layout][end-justified] { justify-content: flex-end; }
            html /deep/ [layout][around-justified] { justify-content: space-around; }
            html /deep/ [layout][justified] { justify-content: space-between; }
            html /deep/ [self-start] { align-self: flex-start; }
            html /deep/ [self-center] { align-self: center; }
            html /deep/ [self-end] { align-self: flex-end; }
            html /deep/ [self-stretch] { align-self: stretch; }
            html /deep/ [block] { display: block; }
            html /deep/ [hidden] { display: none !important; }
            html /deep/ [relative] { position: relative; }
            html /deep/ [fit] { position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; }
            body[fullbleed] { margin: 0px; height: 100vh; }
            html /deep/ [segment], html /deep/ segment { display: block; position: relative; box-sizing: border-box; margin: 1em 0.5em; padding: 1em; -webkit-box-shadow: rgba(0, 0, 0, 0.0980392) 0px 0px 0px 1px; box-shadow: rgba(0, 0, 0, 0.0980392) 0px 0px 0px 1px; border-top-left-radius: 5px; border-top-right-radius: 5px; border-bottom-right-radius: 5px; border-bottom-left-radius: 5px; background-color: white; }
            html /deep/ core-icon { display: inline-block; vertical-align: middle; background-repeat: no-repeat; }
            html /deep/ core-icon[size=""] { position: relative; }
        </style>
    </defs>
    <g id="airplanemode-on">
        <path d="M10.2,9"/>
    </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 24 24"><defs xmlns="http://www.w3.org/1999/xhtml">
        <style type="text/css">html /deep/ [layout][horizontal],html /deep/ [layout][vertical]{display:flex}html /deep/ [layout][horizontal][inline],html /deep/ [layout][vertical][inline]{display:inline-flex}html /deep/ [layout][horizontal]{flex-direction:row}html /deep/ [layout][horizontal][reverse]{flex-direction:row-reverse}html /deep/ [layout][vertical]{flex-direction:column}html /deep/ [layout][vertical][reverse]{flex-direction:column-reverse}html /deep/ [layout][wrap]{flex-wrap:wrap}html /deep/ [layout][wrap-reverse]{flex-wrap:wrap-reverse}html /deep/ [flex]{flex:0px}html /deep/ [flex][auto]{flex:auto}html /deep/ [flex][none]{flex:none}html /deep/ [flex][one]{flex:0px}html /deep/ [flex][two]{flex:2 0px}html /deep/ [flex][three]{flex:3 0px}html /deep/ [flex][four]{flex:4 0px}html /deep/ [flex][five]{flex:5 0px}html /deep/ [flex][six]{flex:6 0px}html /deep/ [flex][seven]{flex:7 0px}html /deep/ [flex][eight]{flex:8 0px}html /deep/ [flex][nine]{flex:9 0px}html /deep/ [flex][ten]{flex:10 0px}html /deep/ [flex][eleven]{flex:11 0px}html /deep/ [flex][twelve]{flex:12 0px}html /deep/ [layout][start]{align-items:flex-start}html /deep/ [layout][center]{align-items:center}html /deep/ [layout][end]{align-items:flex-end}html /deep/ [layout][start-justified]{justify-content:flex-start}html /deep/ [layout][center-justified]{justify-content:center}html /deep/ [layout][end-justified]{justify-content:flex-end}html /deep/ [layout][around-justified]{justify-content:space-around}html /deep/ [layout][justified]{justify-content:space-between}html /deep/ [self-start]{align-self:flex-start}html /deep/ [self-center]{align-self:center}html /deep/ [self-end]{align-self:flex-end}html /deep/ [self-stretch]{align-self:stretch}html /deep/ [block]{display:block}html /deep/ [hidden]{display:none!important}html /deep/ [relative]{position:relative}html /deep/ [fit]{position:absolute;inset:0}body[fullbleed]{height:100vh;margin:0}html /deep/ segment,html /deep/ [segment]{box-sizing:border-box;background-color:#fff;border-radius:5px;margin:1em.5em;padding:1em;display:block;position:relative;-webkit-box-shadow:#00000019 0 0 0 1px;box-shadow:#00000019 0 0 0 1px}html /deep/ core-icon{vertical-align:middle;background-repeat:no-repeat;display:inline-block}html /deep/ core-icon[size=""]{position:relative}</style>
    </defs><g id="airplanemode-on"><path d="M10.2 9"/></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" standalone="no"?>
<svg viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <defs xmlns="http://www.w3.org/1999/xhtml">
        <style type="text/css">
            html /deep/ [layout][horizontal], html /deep/ [layout][vertical] { display: flex; }
            html /deep/ [layout][horizontal][inline], html /deep/ [layout][vertical][inline] { display: inline-flex; }
            html /deep/ [layout][horizontal] { flex-direction: row; }
            html /deep/ [layout][horizontal][reverse] { flex-direction: row-reverse; }
            html /deep/ [layout][vertical] { flex-direction: column; }
            html /deep/ [layout][vertical][reverse] { flex-direction: column-reverse; }
            html /deep/ [layout][wrap] { flex-wrap: wrap; }
            html /deep/ [layout][wrap-reverse] { flex-wrap: wrap-reverse; }
            html /deep/ [flex] { flex: 1 1 0px; }
            html /deep/ [flex][auto] { flex: 1 1 auto; }
            html /deep/ [flex][none] { flex: 0 0 auto; }
            html /deep/ [flex][one] { flex: 1 1 0px; }
            html /deep/ [flex][two] { flex: 2 1 0px; }
            html /deep/ [flex][three] { flex: 3 1 0px; }
            html /deep/ [flex][four] { flex: 4 1 0px; }
            html /deep/ [flex][five] { flex: 5 1 0px; }
            html /deep/ [flex][six] { flex: 6 1 0px; }
            html /deep/ [flex][seven] { flex: 7 1 0px; }
            html /deep/ [flex][eight] { flex: 8 1 0px; }
            html /deep/ [flex][nine] { flex: 9 1 0px; }
            html /deep/ [flex][ten] { flex: 10 1 0px; }
            html /deep/ [flex][eleven] { flex: 11 1 0px; }
            html /deep/ [flex][twelve] { flex: 12 1 0px; }
            html /deep/ [layout][start] { align-items: flex-start; }
            html /deep/ [layout][center] { align-items: center; }
            html /deep/ [layout][end] { align-items: flex-end; }
            html /deep/ [layout][start-justified] { justify-content: flex-start; }
            html /deep/ [layout][center-justified] { justify-content: center; }
            html /deep/ [layout][end-justified] { justify-content: flex-end; }
            html /deep/ [layout][around-justified] { justify-content: space-around; }
            html /deep/ [layout][justified] { justify-content: space-between; }
            html /deep/ [self-start] { align-self: flex-start; }
            html /deep/ [self-center] { align-self: center; }
            html /deep/ [self-end] { align-self: flex-end; }
            html /deep/ [self-stretch] { align-self: stretch; }
            html /deep/ [block] { display: block; }
            html /deep/ [hidden] { display: none !important; }
            html /deep/ [relative] { position: relative; }
            html /deep/ [fit] { position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; }
            body[fullbleed] { margin: 0px; height: 100vh; }
            html /deep/ [segment], html /deep/ segment { display: block; position: relative; box-sizing: border-box; margin: 1em 0.5em; padding: 1em; -webkit-box-shadow: rgba(0, 0, 0, 0.0980392) 0px 0px 0px 1px; box-shadow: rgba(0, 0, 0, 0.0980392) 0px 0px 0px 1px; border-top-left-radius: 5px; border-top-right-radius: 5px; border-bottom-right-radius: 5px; border-bottom-left-radius: 5px; background-color: white; }
            html /deep/ core-icon { display: inline-block; vertical-align: middle; background-repeat: no-repeat; }
            html /deep/ core-icon[size=""] { position: relative; }
        </style>
    </defs>
    <g id="airplanemode-on">
        <path d="M10.2,9"/>
    </g>
</svg>

```
