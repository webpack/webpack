## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,23] =[24,25] string[26,31|27,30]="\\." ,[31,32] name[33,38] =[39,40] string[41,46|42,45]="\\/" ,[46,47] name[48,51] =[52,53] `[54,55] template[55,58] ${[58,60] name[60,65] }[65,66] template[66,69] `[69,70] ;[70,71] return[72,78] {[79,80] name[81,84] ,[84,85] name[86,89] ,[89,90] name[91,95] :[95,96] name[97,98] +/-[99,100] name[101,104] }[105,106] }[107,108] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body: FunctionDeclaration[0,108]
    id: Identifier[9,10] name="m"
    params: Identifier[11,12] name="b"
    body: BlockStatement[14,108]
      body[0]: VariableDeclaration[16,71] kind="var"
        declarations[0]: VariableDeclarator[20,31]
          id: Identifier[20,23] name="dot"
          init: Literal[26,31] value="\\." raw="\"\\\\.\""
        declarations[1]: VariableDeclarator[33,46]
          id: Identifier[33,38] name="slash"
          init: Literal[41,46] value="\\/" raw="\"\\\\/\""
        declarations[2]: VariableDeclarator[48,70]
          id: Identifier[48,51] name="end"
          init: TemplateLiteral[54,70]
            quasis[0]: TemplateElement[55,58] value={"raw":"(?:","cooked":"(?:"}
            quasis[1]: TemplateElement[66,69] value={"raw":"|$)","cooked":"|$)"} tail
            expressions: Identifier[60,65] name="slash"
      body[1]: ReturnStatement[72,106]
        argument: ObjectExpression[79,106]
          properties[0]: Property[81,84] shorthand kind="init"
            key: Identifier[81,84] name="dot"
            value: Identifier[81,84] name="dot"
          properties[1]: Property[86,89] shorthand kind="init"
            key: Identifier[86,89] name="end"
            value: Identifier[86,89] name="end"
          properties[2]: Property[91,104] kind="init"
            key: Identifier[91,95] name="ends"
            value: BinaryExpression[97,104] operator="+"
              left: Identifier[97,98] name="b"
              right: Identifier[101,104] name="end"
```

## prints {"mode":"beautify"}: code

```
function m(b) {
  var dot = "\\.", slash = "\\/", end = `(?:${slash}|$)`;
  return { dot: dot, end: end, ends: b + end };
}
```

## prints {"mode":"minify"}: code

```
function m(b){var dot="\\.",slash="\\/",end=`(?:${slash}|$)`;return{dot:dot,end:end,ends:b+end}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(n){return{dot:"\\.",end:"(?:\\/|$)",ends:n+"(?:\\/|$)"}}
```

## prints {"mode":"copy"}: code

```
function m(b) { var dot = "\\.", slash = "\\/", end = `(?:${slash}|$)`; return { dot, end, ends: b + end } }
```
