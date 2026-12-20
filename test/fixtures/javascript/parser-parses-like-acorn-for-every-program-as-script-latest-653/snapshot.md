## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,20] name[21,28]="ab" =[29,30] num[31,32] ;[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,35]
      body: VariableDeclaration[15,33] kind="using"
        declarations: VariableDeclarator[21,32]
          id: Identifier[21,28] name="ab"
          init: Literal[31,32] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  using ab = 1;
}
```

## prints {"mode":"minify"}: code

```
function f(){using ab=1}
```

## prints {"mode":"copy"}: code

```
function f() { using a\u0062 = 1; }
```
