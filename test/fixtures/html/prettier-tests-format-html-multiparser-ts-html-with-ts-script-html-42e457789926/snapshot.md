## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,44] attr[52,56|58,60|57,58|60,61]" open[44,62|45,51] text[62,223] close[223,232|225,231] text[232,233] close[233,240|235,239] text[240,241] open[241,247|242,246] close[247,254|249,253] text[254,255] close[255,262|257,261] text[262,264] end=264
```

## parses: tree

```
Document[0,264]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,264] name="html" name[17,21] content[32,264] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,233] name="head" name[34,38] content[39,233] startTag[33,39]
      childNodes[0]: Text[39,44] value="\n    "
      childNodes[1]: Element[44,232] name="script" name[45,51] content[62,223] startTag[44,62] endTag[223,232]
        attributes: Attribute[52,61] name="lang" value="ts" name[52,56] value[58,60]
        childNodes: Text[62,223] value="\n    type X = { [\n        K in keyof Y\n    ]: Partial < K >  } ;\n\n    class   Foo< T >{\n\n        constructor ( private foo: keyof Apple ){\n\n\n        }\n    }\n    "
      childNodes[2]: Text[232,233] value="\n"
    childNodes[1]: Text[240,241] value="\n"
    childNodes[2]: Element[241,264] name="body" name[242,246] content[247,264] startTag[241,247]
      childNodes: Text[254,264] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head>
    <script lang="ts">
    type X = { [
        K in keyof Y
    ]: Partial < K >  } ;

    class   Foo< T >{

        constructor ( private foo: keyof Apple ){


        }
    }
    </script>
</head>
<body></body>
</html>


```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><script lang=ts>
    type X = { [
        K in keyof Y
    ]: Partial < K >  } ;

    class   Foo< T >{

        constructor ( private foo: keyof Apple ){


        }
    }
    </script></head><body>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
<head>
    <script lang="ts">
    type X = { [
        K in keyof Y
    ]: Partial < K >  } ;

    class   Foo< T >{

        constructor ( private foo: keyof Apple ){


        }
    }
    </script>
</head>
<body></body>
</html>


```
