## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,18] =[18,19] name[19,20] ;[20,21] name[21,27] .[27,28] name[28,37] .[37,38] name[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: AssignmentExpression[0,20] operator="="
      left: MemberExpression[0,18]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,18] name="x"
      right: Identifier[19,20] name="f"
  body[1]: ExpressionStatement[21,39]
    expression: MemberExpression[21,39]
      object: MemberExpression[21,37]
        object: Identifier[21,27] name="Object"
        property: Identifier[28,37] name="prototype"
      property: Identifier[38,39] name="x"
```

## prints {"mode":"beautify"}: code

```
Object.prototype.x = f;
Object.prototype.x;
```

## prints {"mode":"minify"}: code

```
Object.prototype.x=f;Object.prototype.x;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.prototype.x=f,Object.prototype.x;
```

## prints {"mode":"copy"}: code

```
Object.prototype.x=f;Object.prototype.x
```
