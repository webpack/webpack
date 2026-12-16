## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,26] =[26,27] {[27,28] name[28,31] name[32,33] ([33,34] )[34,35] {[35,36] name[36,43] .[43,44] name[44,47] ([47,48] string[48,53|49,52]="get" )[53,54] ;[54,55] return[55,61] num[62,63] }[63,64] }[64,65] ;[65,66] name[66,73] .[73,74] name[74,77] ([77,78] string[78,84|79,83]="1234" .[84,85] name[85,86] +/-[86,87] num[87,88] )[88,89] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: ExpressionStatement[0,66]
    expression: AssignmentExpression[0,65] operator="="
      left: MemberExpression[0,26]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="String"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,26] name="__proto__"
      right: ObjectExpression[27,65]
        properties: Property[28,64] kind="get"
          key: Identifier[32,33] name="a"
          value: FunctionExpression[33,64]
            body: BlockStatement[35,64]
              body[0]: ExpressionStatement[36,55]
                expression: CallExpression[36,54]
                  callee: MemberExpression[36,47]
                    object: Identifier[36,43] name="console"
                    property: Identifier[44,47] name="log"
                  arguments: Literal[48,53] value="get" raw="\"get\""
              body[1]: ReturnStatement[55,63]
                argument: Literal[62,63] value=3 raw="3"
  body[1]: ExpressionStatement[66,89]
    expression: CallExpression[66,89]
      callee: MemberExpression[66,77]
        object: Identifier[66,73] name="console"
        property: Identifier[74,77] name="log"
      arguments: BinaryExpression[78,88] operator="+"
        left: MemberExpression[78,86]
          object: Literal[78,84] value="1234" raw="\"1234\""
          property: Identifier[85,86] name="a"
        right: Literal[87,88] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
String.prototype.__proto__ =
  {
    get a() {
      console.log("get");
      return 3;
    }
  };
console.log("1234".a + 1);
```

## prints {"mode":"minify"}: code

```
String.prototype.__proto__={get a(){console.log("get");return 3}};console.log("1234".a+1);
```

## prints {"mode":"minify","module":false,"ecma":2022,"mangle":false,"compress":{"defaults":false,"evaluate":true,"unsafe":true}}: code

```
String.prototype.__proto__={get a(){console.log(`get`);return 3}};console.log(`1234`.a+1);
```

## prints {"mode":"copy"}: code

```
String.prototype.__proto__={get a(){console.log("get");return 3}};console.log("1234".a+1)

```
