## tokenizes: tokens

```
var[9,12] name[13,14] =[15,16] string[17,23|18,22]="\u0001" ;[23,24] var[33,36] name[37,44]="ꀈ1" =[45,46] string[47,53|48,52]="\u0010" ;[53,54] comment[55,84|57,84|55,57]// var[93,96] name[97,103]="Ā" =[104,105] string[106,114|107,113]="Ā" ;[114,115] var[124,127] name[128,134]="က" =[135,136] string[137,145|138,144]="က" ;[145,146] var[155,158] name[159,168]="𐀀" =[169,170] string[171,182|172,181]="𐀀" ;[182,183] var[192,195] name[196,205]="丽" =[206,207] string[208,220|209,219]="􀀀" ;[220,221] end=226
```

## parses: tree

```
Program[0,226] sourceType="module"
  body[0]: VariableDeclaration[9,24] kind="var"
    declarations: VariableDeclarator[13,23]
      id: Identifier[13,14] name="a"
      init: Literal[17,23] value="\u0001" raw="\"\\x01\""
  body[1]: VariableDeclaration[33,54] kind="var"
    declarations: VariableDeclarator[37,53]
      id: Identifier[37,44] name="ꀈ1"
      init: Literal[47,53] value="\u0010" raw="\"\\x10\""
  body[2]: VariableDeclaration[93,115] kind="var"
    declarations: VariableDeclarator[97,114]
      id: Identifier[97,103] name="Ā"
      init: Literal[106,114] value="Ā" raw="\"\\u0100\""
  body[3]: VariableDeclaration[124,146] kind="var"
    declarations: VariableDeclarator[128,145]
      id: Identifier[128,134] name="က"
      init: Literal[137,145] value="က" raw="\"\\u1000\""
  body[4]: VariableDeclaration[155,183] kind="var"
    declarations: VariableDeclarator[159,182]
      id: Identifier[159,168] name="𐀀"
      init: Literal[171,182] value="𐀀" raw="\"\\u{10000}\""
  body[5]: VariableDeclaration[192,221] kind="var"
    declarations: VariableDeclarator[196,220]
      id: Identifier[196,205] name="丽"
      init: Literal[208,220] value="􀀀" raw="\"\\u{100000}\""
```

## prints {"mode":"beautify"}: code

```
var a = "\u0001";
var ꀈ1 = "\u0010";
var Ā = "Ā";
var က = "က";
var 𐀀 = "𐀀";
var 丽 = "􀀀";
```

## prints {"mode":"minify"}: code

```
var a="\u0001";var ꀈ1="\u0010";var Ā="Ā";var က="က";var 𐀀="𐀀";var 丽="􀀀";
```

## prints {"compress":{"defaults":false},"mangle":false,"format":{"ascii_only":true,"ecma":2015},"mode":"minify"}: code

```
var a=`\x01`;var \ua0081=`\x10`;var \u0100=`\u0100`;var \u1000=`\u1000`;var \u{10000}=`\u{10000}`;var \u{2f800}=`\u{100000}`;
```

## prints {"mode":"copy"}: code

```

        var a = "\x01";
        var \ua0081 = "\x10"; // \u0081 only in ID_Continue
        var \u0100 = "\u0100";
        var \u1000 = "\u1000";
        var \u{10000} = "\u{10000}";
        var \u{2f800} = "\u{100000}";
    
```
