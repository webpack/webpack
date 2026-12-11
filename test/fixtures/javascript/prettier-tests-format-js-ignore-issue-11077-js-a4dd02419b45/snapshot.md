## tokenizes: tokens

```
function[0,8] name[9,19] ([19,20] name[20,21] )[21,22] {[23,24] ([28,29] comment[34,52|36,52|34,36]// comment[57,84|59,84|57,59]// name[89,90] .[90,91] name[91,92] |[93,94] name[99,100] .[100,101] name[101,102] )[105,106] .[106,107] name[107,111] ([111,112] null[112,116] )[116,117] }[119,120] function[122,130] name[131,141] ([141,142] name[142,143] )[143,144] {[145,146] comment[149,167|151,167|149,151]// ([170,171] comment[176,203|178,203|176,178]// name[208,209] .[209,210] name[210,211] |[212,213] name[218,219] .[219,220] name[220,221] )[224,225] .[225,226] name[226,230] ([230,231] null[231,235] )[235,236] }[238,239] end=240
```

## parses: tree

```
Program[0,240] sourceType="script"
  body[0]: FunctionDeclaration[0,120]
    id: Identifier[9,19] name="HelloWorld"
    params: Identifier[20,21] name="x"
    body: BlockStatement[23,120]
      body: ExpressionStatement[28,117]
        expression: CallExpression[28,117]
          callee: MemberExpression[28,111]
            object: BinaryExpression[89,102] operator="|"
              left: MemberExpression[89,92]
                object: Identifier[89,90] name="x"
                property: Identifier[91,92] name="a"
              right: MemberExpression[99,102]
                object: Identifier[99,100] name="x"
                property: Identifier[101,102] name="b"
            property: Identifier[107,111] name="call"
          arguments: Literal[112,116] raw="null"
  body[1]: FunctionDeclaration[122,239]
    id: Identifier[131,141] name="HelloWorld"
    params: Identifier[142,143] name="x"
    body: BlockStatement[145,239]
      body: ExpressionStatement[170,236]
        expression: CallExpression[170,236]
          callee: MemberExpression[170,230]
            object: BinaryExpression[208,221] operator="|"
              left: MemberExpression[208,211]
                object: Identifier[208,209] name="x"
                property: Identifier[210,211] name="a"
              right: MemberExpression[218,221]
                object: Identifier[218,219] name="x"
                property: Identifier[220,221] name="b"
            property: Identifier[226,230] name="call"
          arguments: Literal[231,235] raw="null"
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'HelloWorld' has already been declared (12:9)
```
