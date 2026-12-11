## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] }[8,9] const[9,14] name[15,17] =[17,18] name[18,19] /[19,20] name[20,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: ClassDeclaration[0,9]
    id: Identifier[6,7] name="a"
    body: ClassBody[7,9]
  body[1]: VariableDeclaration[9,23] kind="const"
    declarations: VariableDeclarator[15,22]
      id: Identifier[15,17] name="Ti"
      init: BinaryExpression[18,22] operator="/"
        left: Identifier[18,19] name="a"
        right: Identifier[20,22] name="yi"
```

## prints {"mode":"beautify"}: code

```
class a {}
const Ti = a / yi;
```

## prints {"mode":"minify"}: code

```
class a{}const Ti=a/yi;
```

## prints {"mode":"copy"}: code

```
class a{}const Ti=a/yi;
```
