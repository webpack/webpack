## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] string[14,21|15,20]="plain" ;[21,22] const[23,28] name[29,33] =[34,35] string[36,47|37,46]="back`tick" ;[47,48] const[49,54] name[55,68] =[69,70] string[71,83|72,82]="${literal}" ;[83,84] const[85,90] name[91,97] =[98,99] string[100,122|101,121]="both ' and \" quotes" ;[122,123] const[124,129] name[130,137] =[138,139] string[140,168|141,167]="slash\\ newline\n nul\u0000end" ;[168,169] name[170,177] .[177,178] name[178,181] ([181,182] name[182,187] ,[187,188] name[189,193] ,[193,194] name[195,208] ,[208,209] name[210,216] ,[216,217] name[218,225] )[225,226] ;[226,227] end=228
```

## parses: tree

```
Program[0,228] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,11] name="plain"
      init: Literal[14,21] value="plain" raw="\"plain\""
  body[1]: VariableDeclaration[23,48] kind="const"
    declarations: VariableDeclarator[29,47]
      id: Identifier[29,33] name="tick"
      init: Literal[36,47] value="back`tick" raw="\"back`tick\""
  body[2]: VariableDeclaration[49,84] kind="const"
    declarations: VariableDeclarator[55,83]
      id: Identifier[55,68] name="interpolation"
      init: Literal[71,83] value="${literal}" raw="\"${literal}\""
  body[3]: VariableDeclaration[85,123] kind="const"
    declarations: VariableDeclarator[91,122]
      id: Identifier[91,97] name="quotes"
      init: Literal[100,122] value="both ' and \" quotes" raw="\"both ' and \\\" quotes\""
  body[4]: VariableDeclaration[124,169] kind="const"
    declarations: VariableDeclarator[130,168]
      id: Identifier[130,137] name="escaped"
      init: Literal[140,168] value="slash\\ newline\n nul\u0000end" raw="\"slash\\\\ newline\\n nul\\0end\""
  body[5]: ExpressionStatement[170,227]
    expression: CallExpression[170,226]
      callee: MemberExpression[170,181]
        object: Identifier[170,177] name="console"
        property: Identifier[178,181] name="log"
      arguments[0]: Identifier[182,187] name="plain"
      arguments[1]: Identifier[189,193] name="tick"
      arguments[2]: Identifier[195,208] name="interpolation"
      arguments[3]: Identifier[210,216] name="quotes"
      arguments[4]: Identifier[218,225] name="escaped"
```

## prints {"mode":"beautify"}: code

```
const plain = "plain";
const tick = "back`tick";
const interpolation = "${literal}";
const quotes = "both ' and \" quotes";
const escaped = "slash\\ newline\n nul\0end";
console.log(plain, tick, interpolation, quotes, escaped);
```

## prints {"mode":"minify"}: code

```
const plain="plain";const tick="back`tick";const interpolation="${literal}";const quotes="both ' and \" quotes";const escaped="slash\\ newline\n nul\0end";console.log(plain,tick,interpolation,quotes,escaped);
```

## prints {"mode":"minify","ecma":2020,"compress":{"defaults":false},"mangle":false}: code

```
const plain=`plain`,tick="back`tick",interpolation="${literal}",quotes="both ' and \" quotes",escaped=`slash\\ newline\n nul\0end`;console.log(plain,tick,"${literal}",quotes,escaped);
```

## prints {"mode":"copy"}: code

```
const plain = "plain";
const tick = "back`tick";
const interpolation = "${literal}";
const quotes = "both ' and \" quotes";
const escaped = "slash\\ newline\n nul\0end";
console.log(plain, tick, interpolation, quotes, escaped);

```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"ecma":2020,"format":{}}: code

```
const plain=`plain`,tick="back`tick",interpolation="${literal}",quotes="both ' and \" quotes",escaped=`slash\\ newline\n nul\0end`;console.log(plain,tick,"${literal}",quotes,escaped);
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"ecma":2020,"format":{"templateLiteral":false}}: code

```
const plain="plain",tick="back`tick",interpolation="${literal}",quotes="both ' and \" quotes",escaped="slash\\ newline\n nul\0end";console.log(plain,tick,"${literal}",quotes,escaped);
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"ecma":2020,"format":{"quoteStyle":1}}: code

```
const plain='plain',tick='back`tick',interpolation='${literal}',quotes='both \' and " quotes',escaped='slash\\ newline\n nul\0end';console.log(plain,tick,'${literal}',quotes,escaped);
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"ecma":2020,"format":{"semicolons":false}}: code

```
const plain="plain",tick="back`tick",interpolation="${literal}",quotes="both ' and \" quotes",escaped="slash\\ newline\n nul\0end"
console.log(plain,tick,"${literal}",quotes,escaped)

```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"ecma":2020,"format":{"asciiOnly":true,"inlineScript":true}}: code

```
const plain=`plain`,tick="back`tick",interpolation="${literal}",quotes="both ' and \" quotes",escaped=`slash\\ newline\n nul\0end`;console.log(plain,tick,"${literal}",quotes,escaped);
```
