## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] ;[25,26] try[26,29] {[29,30] name[30,31] ([31,32] )[32,33] }[33,34] catch[34,39] ([39,40] name[40,41] )[41,42] {[42,43] }[43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,45]
      body[0]: IfStatement[14,26]
        test: Identifier[17,18] name="a"
        consequent: ReturnStatement[19,26]
      body[1]: TryStatement[26,44]
        block: BlockStatement[29,34]
          body: ExpressionStatement[30,33]
            expression: CallExpression[30,33]
              callee: Identifier[30,31] name="g"
        handler: CatchClause[34,44]
          param: Identifier[40,41] name="e"
          body: BlockStatement[42,44]
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return;
  try {
    g();
  } catch (e) {}
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return;try{g()}catch(e){}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(t){if(!t)try{g()}catch(t){}}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)return;try{g()}catch(e){}}
```
