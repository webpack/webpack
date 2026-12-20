## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[16,17] name[17,20] name[21,22] ;[22,23] return[23,29] ([29,30] name[30,31] =[31,32] name[32,33] .[33,34] name[34,37] )[37,38] ==/!=/===/!==[38,40] null[40,44] &&[44,46] name[46,47] .[47,48] name[48,51] ([51,52] )[52,53] }[53,54] name[54,61] .[61,62] name[62,65] ([65,66] name[66,70] ([70,71] {[71,72] name[72,75] :[75,76] null[76,80] }[80,81] )[81,82] ==/!=/===/!==[82,85] false[85,90] )[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: FunctionDeclaration[0,54]
    id: Identifier[9,13] name="test"
    params: Identifier[14,15] name="o"
    body: BlockStatement[16,54]
      body[0]: VariableDeclaration[17,23] kind="let"
        declarations: VariableDeclarator[21,22]
          id: Identifier[21,22] name="t"
      body[1]: ReturnStatement[23,53]
        argument: LogicalExpression[29,53] operator="&&"
          left: BinaryExpression[29,44] operator="!="
            left: AssignmentExpression[30,37] operator="="
              left: Identifier[30,31] name="t"
              right: MemberExpression[32,37]
                object: Identifier[32,33] name="o"
                property: Identifier[34,37] name="ref"
            right: Literal[40,44] raw="null"
          right: CallExpression[46,53]
            callee: MemberExpression[46,51]
              object: Identifier[46,47] name="t"
              property: Identifier[48,51] name="run"
  body[1]: ExpressionStatement[54,92]
    expression: CallExpression[54,91]
      callee: MemberExpression[54,65]
        object: Identifier[54,61] name="console"
        property: Identifier[62,65] name="log"
      arguments: BinaryExpression[66,90] operator="==="
        left: CallExpression[66,82]
          callee: Identifier[66,70] name="test"
          arguments: ObjectExpression[71,81]
            properties: Property[72,80] kind="init"
              key: Identifier[72,75] name="ref"
              value: Literal[76,80] raw="null"
        right: Literal[85,90] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function test(o) {
  let t;
  return (t = o.ref) != null && t.run();
}
console.log(test({ ref: null }) === false);
```

## prints {"mode":"minify"}: code

```
function test(o){let t;return(t=o.ref)!=null&&t.run()}console.log(test({ref:null})===false);
```

## prints {"ecma":2020,"compress":{"ecma":2020},"mangle":false,"module":false,"mode":"minify"}: code

```
function test(o){let t;return(t=o.ref)!=null&&t.run()}console.log(test({ref:null})===!1);
```

## prints {"mode":"copy"}: code

```
function test(o){let t;return(t=o.ref)!=null&&t.run()}console.log(test({ref:null})===false);

```
