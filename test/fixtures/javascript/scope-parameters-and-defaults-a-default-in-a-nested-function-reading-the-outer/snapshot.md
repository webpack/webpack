## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] function[19,27] name[28,33] ([33,34] name[34,35] =[36,37] name[38,39] )[39,40] {[41,42] var[43,46] name[47,48] ;[48,49] }[50,51] var[52,55] name[56,57] ;[57,58] }[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: FunctionDeclaration[0,60]
    id: Identifier[9,14] name="outer"
    body: BlockStatement[17,60]
      body[0]: FunctionDeclaration[19,51]
        id: Identifier[28,33] name="inner"
        params: AssignmentPattern[34,39]
          left: Identifier[34,35] name="p"
          right: Identifier[38,39] name="q"
        body: BlockStatement[41,51]
          body: VariableDeclaration[43,49] kind="var"
            declarations: VariableDeclarator[47,48]
              id: Identifier[47,48] name="q"
      body[1]: VariableDeclaration[52,58] kind="var"
        declarations: VariableDeclarator[56,57]
          id: Identifier[56,57] name="q"
```

## prints {"mode":"beautify"}: code

```
function outer() {
  function inner(p = q) {
    var q;
  }
  var q;
}
```

## prints {"mode":"minify"}: code

```
function outer(){function inner(p=q){var q}var q}
```

## prints {"mode":"copy"}: code

```
function outer() { function inner(p = q) { var q; } var q; }
```
