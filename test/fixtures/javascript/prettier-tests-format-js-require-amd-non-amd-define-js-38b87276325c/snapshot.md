## tokenizes: tokens

```
const[0,5] name[6,18] =[19,20] name[21,27] ([27,28] string[31,52|32,51]="some string literal" ,[52,53] name[56,71] ,[71,72] name[75,93] )[94,95] ;[95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body: VariableDeclaration[0,96] kind="const"
    declarations: VariableDeclarator[6,95]
      id: Identifier[6,18] name="someVariable"
      init: CallExpression[21,95]
        callee: Identifier[21,27] name="define"
        arguments[0]: Literal[31,52] value="some string literal" raw="\"some string literal\""
        arguments[1]: Identifier[56,71] name="anotherVariable"
        arguments[2]: Identifier[75,93] name="yetAnotherVariable"
```

## prints {"mode":"beautify"}: code

```
const someVariable =
  define("some string literal", anotherVariable, yetAnotherVariable);
```

## prints {"mode":"minify"}: code

```
const someVariable=define("some string literal",anotherVariable,yetAnotherVariable);
```

## prints {"mode":"copy"}: code

```
const someVariable = define(
  "some string literal",
  anotherVariable,
  yetAnotherVariable
);

```
