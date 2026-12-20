## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,86] =[87,88] name[89,93] .[93,94] name[94,97] ;[97,98] name[99,106] .[106,107] name[107,110] ([110,111] name[111,115] ([115,116] +/-[116,117] num[117,118] )[118,119] )[119,120] ;[120,121] var[122,125] name[126,129] =[130,131] name[132,136] ;[136,137] name[138,145] .[145,146] name[146,149] ([149,150] name[150,153] ([153,154] )[154,155] )[155,156] ;[156,157] var[158,161] name[162,166] =[167,168] num[169,170] ;[170,171] name[172,179] .[179,180] name[180,183] ([183,184] name[184,187] ([187,188] string[188,194|189,193]="kept" )[194,195] )[195,196] ;[196,197] end=198
```

## parses: tree

```
Program[0,198] sourceType="script"
  body[0]: VariableDeclaration[78,98] kind="var"
    declarations: VariableDeclarator[82,97]
      id: Identifier[82,86] name="read"
      init: MemberExpression[89,97]
        object: Identifier[89,93] name="Math"
        property: Identifier[94,97] name="abs"
  body[1]: ExpressionStatement[99,121]
    expression: CallExpression[99,120]
      callee: MemberExpression[99,110]
        object: Identifier[99,106] name="console"
        property: Identifier[107,110] name="log"
      arguments: CallExpression[111,119]
        callee: Identifier[111,115] name="read"
        arguments: UnaryExpression[116,118] prefix operator="-"
          argument: Literal[117,118] value=1 raw="1"
  body[2]: VariableDeclaration[122,137] kind="var"
    declarations: VariableDeclarator[126,136]
      id: Identifier[126,129] name="run"
      init: Identifier[132,136] name="eval"
  body[3]: ExpressionStatement[138,157]
    expression: CallExpression[138,156]
      callee: MemberExpression[138,149]
        object: Identifier[138,145] name="console"
        property: Identifier[146,149] name="log"
      arguments: CallExpression[150,155]
        callee: Identifier[150,153] name="run"
  body[4]: VariableDeclaration[158,171] kind="var"
    declarations: VariableDeclarator[162,170]
      id: Identifier[162,166] name="kept"
      init: Literal[169,170] value=2 raw="2"
  body[5]: ExpressionStatement[172,197]
    expression: CallExpression[172,196]
      callee: MemberExpression[172,183]
        object: Identifier[172,179] name="console"
        property: Identifier[180,183] name="log"
      arguments: CallExpression[184,195]
        callee: Identifier[184,187] name="run"
        arguments: Literal[188,194] value="kept" raw="\"kept\""
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"toplevel":true,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
console.log((0,Math.abs)(-1));var o=eval;console.log(o());var kept=2;console.log(o("kept"));
```
