## tokenizes: tokens

```
comment[0,9|2,9|0,2]// function[10,18] name[19,26] ([27,28] )[28,29] {[30,31] const[34,39] name[40,42] =[43,44] string[45,49|46,48]="hi" }[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[10,51]
    id: Identifier[19,26] name="ehllooo"
    body: BlockStatement[30,51]
      body: VariableDeclaration[34,49] kind="const"
        declarations: VariableDeclarator[40,49]
          id: Identifier[40,42] name="hi"
          init: Literal[45,49] value="hi" raw="\"hi\""
```

## prints {"mode":"beautify"}: code

```
function ehllooo() {
  const hi = "hi";
}
```

## prints {"mode":"minify"}: code

```
function ehllooo(){const hi="hi"}
```

## prints {"mode":"copy"}: code

```
// hi lol
function ehllooo () {
  const hi = "hi"
}

```
