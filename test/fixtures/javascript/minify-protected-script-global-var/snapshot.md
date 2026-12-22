## tokenizes: tokens

```
var[9,12] name[13,16] ;[16,17] name[26,33] .[33,34] name[34,37] ([37,38] null[51,55] ,[55,56] name[69,78] ,[78,79] name[92,100] ,[100,101] name[114,117] ,[117,118] name[131,139] *[140,141] name[142,151] ,[151,152] name[165,173] .[173,174] name[174,182] ([182,183] )[183,184] ,[184,185] name[198,201] .[201,202] name[202,210] ([210,211] )[211,212] ,[212,213] ([226,227] name[227,235] *[236,237] name[238,247] )[247,248] .[248,249] name[249,257] ([257,258] )[258,259] )[268,269] ;[269,270] end=275
```

## parses: tree

```
Program[0,275] sourceType="module"
  body[0]: VariableDeclaration[9,17] kind="var"
    declarations: VariableDeclarator[13,16]
      id: Identifier[13,16] name="NaN"
  body[1]: ExpressionStatement[26,270]
    expression: CallExpression[26,269]
      callee: MemberExpression[26,37]
        object: Identifier[26,33] name="console"
        property: Identifier[34,37] name="log"
      arguments[0]: Literal[51,55] raw="null"
      arguments[1]: Identifier[69,78] name="undefined"
      arguments[2]: Identifier[92,100] name="Infinity"
      arguments[3]: Identifier[114,117] name="NaN"
      arguments[4]: BinaryExpression[131,151] operator="*"
        left: Identifier[131,139] name="Infinity"
        right: Identifier[142,151] name="undefined"
      arguments[5]: CallExpression[165,184]
        callee: MemberExpression[165,182]
          object: Identifier[165,173] name="Infinity"
          property: Identifier[174,182] name="toString"
      arguments[6]: CallExpression[198,212]
        callee: MemberExpression[198,210]
          object: Identifier[198,201] name="NaN"
          property: Identifier[202,210] name="toString"
      arguments[7]: CallExpression[226,259]
        callee: MemberExpression[226,257]
          object: BinaryExpression[227,247] operator="*"
            left: Identifier[227,235] name="Infinity"
            right: Identifier[238,247] name="undefined"
          property: Identifier[249,257] name="toString"
```

## prints {"mode":"beautify"}: code

```
var NaN;
console.log(
  null,
  undefined,
  Infinity,
  NaN,
  Infinity * undefined,
  Infinity.toString(),
  NaN.toString(),
  (Infinity * undefined).toString()
);
```

## prints {"mode":"minify"}: code

```
var NaN;console.log(null,undefined,Infinity,NaN,Infinity*undefined,Infinity.toString(),NaN.toString(),(Infinity*undefined).toString());
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"evaluate":true},"mangle":false,"format":{"beautify":false}}: code

```
var NaN;console.log(null,void 0,1/0,0/0,0/0,"Infinity","NaN","NaN");
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"evaluate":true},"mangle":false,"format":{"beautify":true}}: code

```
var NaN;console.log(null,void 0,1/0,0/0,0/0,"Infinity","NaN","NaN");
```

## prints {"mode":"copy"}: code

```

        var NaN;
        console.log(
            null,
            undefined,
            Infinity,
            NaN,
            Infinity * undefined,
            Infinity.toString(),
            NaN.toString(),
            (Infinity * undefined).toString()
        );
    
```
