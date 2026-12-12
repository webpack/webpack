## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,29|9,28]="AB😀" end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: VariableDeclaration[0,29] kind="var"
    declarations: VariableDeclarator[4,29]
      id: Identifier[4,5] name="x"
      init: Literal[8,29] value="AB😀" raw="\"\\x41\\u0042\\u{1F600}\""
```

## prints {"mode":"beautify"}: code

```
var x = "AB😀";
```

## prints {"mode":"minify"}: code

```
var x="AB😀";
```

## prints {"mode":"copy"}: code

```
var x = "\x41\u0042\u{1F600}"
```
