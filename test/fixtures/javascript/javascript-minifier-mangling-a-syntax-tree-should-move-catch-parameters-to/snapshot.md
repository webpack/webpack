## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] try[19,22] {[23,24] name[25,26] ([26,27] )[27,28] }[29,30] catch[31,36] ([37,38] name[38,39] )[39,40] {[41,42] name[43,44] ([44,45] name[45,46] )[46,47] }[48,49] var[50,53] name[54,55] =[56,57] name[58,59] ;[59,60] return[61,67] name[68,69] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="t"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[17,71]
      body[0]: TryStatement[19,49]
        block: BlockStatement[23,30]
          body: ExpressionStatement[25,28]
            expression: CallExpression[25,28]
              callee: Identifier[25,26] name="a"
        handler: CatchClause[31,49]
          param: Identifier[38,39] name="e"
          body: BlockStatement[41,49]
            body: ExpressionStatement[43,47]
              expression: CallExpression[43,47]
                callee: Identifier[43,44] name="b"
                arguments: Identifier[45,46] name="e"
      body[1]: VariableDeclaration[50,60] kind="var"
        declarations: VariableDeclarator[54,59]
          id: Identifier[54,55] name="c"
          init: Identifier[58,59] name="b"
      body[2]: ReturnStatement[61,69]
        argument: Identifier[68,69] name="c"
```

## prints {"mode":"beautify"}: code

```
function t(a, b) {
  try {
    a();
  } catch (e) {
    b(e);
  }
  var c = b;
  return c;
}
```

## prints {"mode":"minify"}: code

```
function t(a,b){try{a()}catch(e){b(e)}var c=b;return c}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function t(c,t){try{c()}catch(c){t(c)}return t}
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
function t(c,t){try{c()}catch(a){t(a)}return t}
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
function t(c,t){try{c()}catch(a){t(a)}return t}
```

## prints {"mode":"minify","compress":{},"mangle":{"ie8":true}}: code

```
function t(c,t){try{c()}catch(a){t(a)}return t}
```

## prints {"mode":"minify","compress":{},"mangle":{"safari10":true}}: code

```
function t(c,t){try{c()}catch(a){t(a)}return t}
```

## prints {"mode":"copy"}: code

```
function t(a, b) { try { a() } catch (e) { b(e) } var c = b; return c }
```
