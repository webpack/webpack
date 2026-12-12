## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,16|9,15]="A b" end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="x"
      init: Literal[8,16] value="A b" raw="\"\\x41 b\""
```

## prints {"mode":"beautify"}: code

```
var x = "A\u2028b";
```

## prints {"mode":"minify"}: code

```
var x="A\u2028b";
```

## prints {"mode":"copy"}: code

```
var x = "\x41 b"
```
