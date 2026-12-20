## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] [[10,11] num[11,15]=255 ,[15,16] num[17,21]=15 ,[21,22] num[23,27]=3 ,[27,28] num[29,30] ,[30,31] string[32,35|33,34]="d" ,[35,36] string[37,40|38,39]="s" ][40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: VariableDeclaration[0,42] kind="const"
    declarations: VariableDeclarator[6,41]
      id: Identifier[6,7] name="a"
      init: ArrayExpression[10,41]
        elements[0]: Literal[11,15] value=255 raw="0xff"
        elements[1]: Literal[17,21] value=15 raw="0o17"
        elements[2]: Literal[23,27] value=3 raw="0b11"
        elements[3]: Literal[29,30] value=0 raw="0"
        elements[4]: Literal[32,35] value="d" raw="\"d\""
        elements[5]: Literal[37,40] value="s" raw="'s'"
```

## prints {"mode":"beautify"}: code

```
const a = [255, 15, 3, 0, "d", "s"];
```

## prints {"mode":"minify"}: code

```
const a=[255,15,3,0,"d","s"];
```

## prints {"mode":"copy"}: code

```
const a = [0xff, 0o17, 0b11, 0, "d", 's'];
```
