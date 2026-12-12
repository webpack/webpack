## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,21|9,20]="a😀b" end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: VariableDeclaration[0,21] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,5] name="x"
      init: Literal[8,21] value="a😀b" raw="\"a\\u{1F600}b\""
```

## prints {"mode":"beautify"}: code

```
var x = "a😀b";
```

## prints {"mode":"minify"}: code

```
var x="a😀b";
```

## prints {"mode":"copy"}: code

```
var x = "a\u{1F600}b"
```
