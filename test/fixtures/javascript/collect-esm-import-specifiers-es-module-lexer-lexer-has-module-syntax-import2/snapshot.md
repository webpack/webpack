## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] string[12,20|13,19]="import" end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,9] name="foo"
      init: Literal[12,20] value="import" raw="\"import\""
```

## prints {"mode":"beautify"}: code

```
const foo = "import";
```

## prints {"mode":"minify"}: code

```
const foo="import";
```

## prints {"mode":"copy"}: code

```
const foo = "import"
```
