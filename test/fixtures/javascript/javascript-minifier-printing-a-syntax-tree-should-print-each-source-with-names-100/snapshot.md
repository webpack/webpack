## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] regexp[9,17|10,15|16,17]=/[/]\//g ,[17,18] name[19,20] =[21,22] regexp[23,33|24,25|26,33]=/x/dgimsuy ,[33,34] name[35,36] =[37,38] regexp[39,45|40,43|44,45]=/[a]/v ;[45,46] name[47,48] =[49,50] `[51,52] template[52,53] ${[53,55] name[55,56] }[56,57] template[57,58] `[58,59] +/-[60,61] `[62,63] template[63,68]="${x}" `[68,69] +/-[70,71] `[72,73] template[73,79]="A" `[79,80] +/-[81,82] name[83,89] .[89,90] name[90,93] `[93,94] template[94,96]="\n" ${[96,98] name[98,99] }[99,100] template[100,102]="\t" `[102,103] ;[103,104] name[105,106] =[107,108] `[109,110] template[110,120] `[120,121] ;[121,122] name[123,126] `[126,127] invalidTemplate[127,135] `[135,136] ;[136,137] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body[0]: VariableDeclaration[0,46] kind="var"
    declarations[0]: VariableDeclarator[4,17]
      id: Identifier[4,6] name="re"
      init: Literal[9,17] raw="/[/]\\//g"
    declarations[1]: VariableDeclarator[19,33]
      id: Identifier[19,20] name="s"
      init: Literal[23,33] raw="/x/dgimsuy"
    declarations[2]: VariableDeclarator[35,45]
      id: Identifier[35,36] name="v"
      init: Literal[39,45] raw="/[a]/v"
  body[1]: ExpressionStatement[47,104]
    expression: AssignmentExpression[47,103] operator="="
      left: Identifier[47,48] name="t"
      right: BinaryExpression[51,103] operator="+"
        left: BinaryExpression[51,80] operator="+"
          left: BinaryExpression[51,69] operator="+"
            left: TemplateLiteral[51,59]
              quasis[0]: TemplateElement[52,53] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[57,58] value={"raw":"c","cooked":"c"} tail
              expressions: Identifier[55,56] name="b"
            right: TemplateLiteral[62,69]
              quasis: TemplateElement[63,68] value={"raw":"\\${x}","cooked":"${x}"} tail
          right: TemplateLiteral[72,80]
            quasis: TemplateElement[73,79] value={"raw":"\\u{41}","cooked":"A"} tail
        right: TaggedTemplateExpression[83,103]
          tag: MemberExpression[83,93]
            object: Identifier[83,89] name="String"
            property: Identifier[90,93] name="raw"
          quasi: TemplateLiteral[93,103]
            quasis[0]: TemplateElement[94,96] value={"raw":"\\n","cooked":"\n"}
            quasis[1]: TemplateElement[100,102] value={"raw":"\\t","cooked":"\t"} tail
            expressions: Identifier[98,99] name="x"
  body[2]: ExpressionStatement[105,122]
    expression: AssignmentExpression[105,121] operator="="
      left: Identifier[105,106] name="u"
      right: TemplateLiteral[109,121]
        quasis: TemplateElement[110,120] value={"raw":"line\nbreak","cooked":"line\nbreak"} tail
  body[3]: ExpressionStatement[123,137]
    expression: TaggedTemplateExpression[123,136]
      tag: Identifier[123,126] name="tag"
      quasi: TemplateLiteral[126,136]
        quasis: TemplateElement[127,135] value={"raw":"\\unicode","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
var re = /[/]\//g, s = /x/dgimsuy, v = /[a]/v;
t = `a${b}c` + `\${x}` + `\u{41}` + String.raw`\n${x}\t`;
u = `line
break`;
tag`\unicode`;
```

## prints {"mode":"minify"}: code

```
var re=/[/]\//g,s=/x/dgimsuy,v=/[a]/v;t=`a${b}c`+`\${x}`+`A`+String.raw`\n${x}\t`;u=`line\nbreak`;tag`\unicode`;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
var re=/[/]\//g,s=/x/dgimsuy,v=/[a]/v;t=`a${b}c\${x}A`+String.raw`\n${x}\t`,u="line\nbreak",tag`\unicode`;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
var re=/[/]\//g,s=/x/dgimsuy,v=/[a]/v;t=`a${b}c\${x}A`+String.raw`\n${x}\t`,u="line\nbreak",tag`\unicode`;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
var re=/[/]\//g,s=/x/dgimsuy,v=/[a]/v;t=`a${b}c\${x}A`+String.raw`\n${x}\t`,u="line\nbreak",tag`\unicode`;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
var re=/[/]\//g,s=/x/dgimsuy,v=/[a]/v
t=`a${b}c\${x}A`+String.raw`\n${x}\t`,u="line\nbreak",tag`\unicode`

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
var re=/[/]\//g,s=/x/dgimsuy,v=/[a]/v;t=`a${b}c\${x}A`+String.raw`\n${x}\t`,u=`line\nbreak`,tag`\unicode`;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
var re=/[/]\//g,s=/x/dgimsuy,v=/[a]/v;t=`a${b}c\${x}A`+String.raw`\n${x}\t`,u=`line\nbreak`,tag`\unicode`;
```

## prints {"mode":"copy"}: code

```
var re = /[/]\//g, s = /x/dgimsuy, v = /[a]/v; t = `a${b}c` + `\${x}` + `\u{41}` + String.raw`\n${x}\t`; u = `line
break`; tag`\unicode`;
```
