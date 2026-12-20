## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] class[8,13] name[14,15] extends[16,23] num[24,25] {[25,26] }[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: VariableDeclaration[0,27] kind="var"
    declarations: VariableDeclarator[4,27]
      id: Identifier[4,5] name="x"
      init: ClassExpression[8,27]
        id: Identifier[14,15] name="A"
        superClass: Literal[24,25] value=0 raw="0"
        body: ClassBody[25,27]
```

## prints {"mode":"beautify"}: code

```
var x = class A extends(0){};
```

## prints {"mode":"minify"}: code

```
var x=class A extends(0){};
```

## prints {"mode":"copy"}: code

```
var x = class A extends 0{}

```
