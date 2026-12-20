## tokenizes: tokens

```
name[0,1] .[1,2] name[2,11] =[12,13] name[14,15] ;[15,16] [[17,18] ][18,19] instanceof[20,30] name[31,35] ;[35,36] name[37,42] .[42,43] name[43,52] [[52,53] name[53,54] ][54,55] =[56,57] name[58,59] ;[59,60] name[61,66] ([66,67] )[67,68] ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: MemberExpression[0,11]
        object: Identifier[0,1] name="o"
        property: Identifier[2,11] name="__proto__"
      right: Identifier[14,15] name="p"
  body[1]: ExpressionStatement[17,36]
    expression: BinaryExpression[17,35] operator="instanceof"
      left: ArrayExpression[17,19]
      right: Identifier[31,35] name="Date"
  body[2]: ExpressionStatement[37,60]
    expression: AssignmentExpression[37,59] operator="="
      left: MemberExpression[37,55] computed
        object: MemberExpression[37,52]
          object: Identifier[37,42] name="Array"
          property: Identifier[43,52] name="prototype"
        property: Identifier[53,54] name="k"
      right: Identifier[58,59] name="q"
  body[3]: ExpressionStatement[61,69]
    expression: CallExpression[61,68]
      callee: Identifier[61,66] name="after"
```

## prints {"mode":"beautify"}: code

```
o.__proto__ = p;
[] instanceof Date;
Array.prototype[k] = q;
after();
```

## prints {"mode":"minify"}: code

```
o.__proto__=p;[]instanceof Date;Array.prototype[k]=q;after();
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
o.__proto__=p,[]instanceof Date,Array.prototype[k]=q,after();
```

## prints {"mode":"copy"}: code

```
o.__proto__ = p;
[] instanceof Date;
Array.prototype[k] = q;
after();

```
