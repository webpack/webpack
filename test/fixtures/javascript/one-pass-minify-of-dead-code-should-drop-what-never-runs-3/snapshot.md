## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] try[15,18] {[19,20] name[21,24] name[25,26] =[27,28] num[29,30] }[31,32] finally[33,40] {[41,42] name[43,46] ([46,47] )[47,48] }[49,50] }[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,52]
      body: TryStatement[15,50]
        block: BlockStatement[19,32]
          body: VariableDeclaration[21,30] kind="let"
            declarations: VariableDeclarator[25,30]
              id: Identifier[25,26] name="a"
              init: Literal[29,30] value=1 raw="1"
        finalizer: BlockStatement[41,50]
          body: ExpressionStatement[43,48]
            expression: CallExpression[43,48]
              callee: Identifier[43,46] name="foo"
```

## prints {"mode":"beautify"}: code

```
function f() {
  try {
    let a = 1;
  } finally {
    foo();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){try{let a=1}finally{foo()}}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){foo()}
```

## prints {"mode":"copy"}: code

```
function f() { try { let a = 1 } finally { foo() } }

```
