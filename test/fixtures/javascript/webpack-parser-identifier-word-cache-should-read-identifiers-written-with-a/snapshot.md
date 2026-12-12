## tokenizes: tokens

```
var[0,3] name[4,12]="abc" =[13,14] name[15,23]="abc" +/-[24,25] name[26,33]="ax" ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: VariableDeclaration[0,34] kind="var"
    declarations: VariableDeclarator[4,33]
      id: Identifier[4,12] name="abc"
      init: BinaryExpression[15,33] operator="+"
        left: Identifier[15,23] name="abc"
        right: Identifier[26,33] name="ax"
```

## prints {"mode":"beautify"}: code

```
var abc = abc + ax;
```

## prints {"mode":"minify"}: code

```
var abc=abc+ax;
```

## prints {"mode":"copy"}: code

```
var \u0061bc = a\u0062c + \u{61}x;
```
