## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,20] name[21,27]="x" =[28,29] num[30,31] ;[31,32] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,34]
      body: VariableDeclaration[15,32] kind="using"
        declarations: VariableDeclarator[21,31]
          id: Identifier[21,27] name="x"
          init: Literal[30,31] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  using x = 1;
}
```

## prints {"mode":"minify"}: code

```
function f(){using x=1}
```

## prints {"mode":"copy"}: code

```
function f() { using \u0078 = 1; }
```
