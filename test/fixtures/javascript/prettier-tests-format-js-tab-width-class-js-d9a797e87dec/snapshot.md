## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] ([18,19] )[19,20] {[21,22] var[27,30] name[31,32] =[33,34] num[35,36] ;[36,37] while[42,47] ([47,48] typeof[48,54] name[55,56] ==/!=/===/!==[57,59] string[60,68|61,67]="number" ||[69,71] typeof[72,78] name[79,80] ==/!=/===/!==[81,83] string[84,92|85,91]="string" )[92,93] {[94,95] name[104,105] =[106,107] name[108,109] +/-[110,111] num[112,113] ;[113,114] if[123,125] ([126,127] true[127,131] )[131,132] name[133,134] =[135,136] string[137,139|138,138]="" ;[139,140] }[145,146] var[151,154] name[155,156] =[157,158] name[159,160] ;[160,161] }[164,165] }[166,167] end=168
```

## parses: tree

```
Program[0,168] sourceType="module"
  body: ClassDeclaration[0,167]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,167]
      body: MethodDefinition[12,165] kind="method"
        key: Identifier[12,18] name="method"
        value: FunctionExpression[18,165]
          body: BlockStatement[21,165]
            body[0]: VariableDeclaration[27,37] kind="var"
              declarations: VariableDeclarator[31,36]
                id: Identifier[31,32] name="x"
                init: Literal[35,36] value=1 raw="1"
            body[1]: WhileStatement[42,146]
              test: LogicalExpression[48,92] operator="||"
                left: BinaryExpression[48,68] operator="=="
                  left: UnaryExpression[48,56] prefix operator="typeof"
                    argument: Identifier[55,56] name="x"
                  right: Literal[60,68] value="number" raw="\"number\""
                right: BinaryExpression[72,92] operator="=="
                  left: UnaryExpression[72,80] prefix operator="typeof"
                    argument: Identifier[79,80] name="x"
                  right: Literal[84,92] value="string" raw="\"string\""
              body: BlockStatement[94,146]
                body[0]: ExpressionStatement[104,114]
                  expression: AssignmentExpression[104,113] operator="="
                    left: Identifier[104,105] name="x"
                    right: BinaryExpression[108,113] operator="+"
                      left: Identifier[108,109] name="x"
                      right: Literal[112,113] value=1 raw="1"
                body[1]: IfStatement[123,140]
                  test: Literal[127,131] value=true raw="true"
                  consequent: ExpressionStatement[133,140]
                    expression: AssignmentExpression[133,139] operator="="
                      left: Identifier[133,134] name="x"
                      right: Literal[137,139] raw="\"\""
            body[2]: VariableDeclaration[151,161] kind="var"
              declarations: VariableDeclarator[155,160]
                id: Identifier[155,156] name="z"
                init: Identifier[159,160] name="x"
```

## prints {"mode":"beautify"}: code

```
class A {
  method() {
    var x = 1;
    while (typeof x == "number" || typeof x == "string") {
      x = x + 1;
      if (true) x = "";
    }
    var z = x;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{method(){var x=1;while(typeof x=="number"||typeof x=="string"){x=x+1;if(true)x=""}var z=x}}
```

## prints {"mode":"copy"}: code

```
class A {
  method() {
    var x = 1;
    while(typeof x == "number" || typeof x == "string") {
        x = x + 1;
        if (true) x = "";
    }
    var z = x;
  }
}

```
