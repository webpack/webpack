## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[22,23] if[23,25] ([25,26] name[26,31] ==/!=/===/!==[31,34] num[34,35] )[35,36] return[36,42] null[43,47] ;[47,48] name[48,51] name[52,58] ;[58,59] comment[59,85|61,83|59,61]/* name[85,91] =[91,92] name[92,97] </>/<=/>=[97,98] num[98,99] ?[99,100] num[100,101] :[101,102] num[102,103] ;[103,104] return[104,110] name[111,117] }[117,118] name[118,125] .[125,126] name[126,129] ([129,130] name[130,136] ([136,137] num[137,138] )[138,139] ,[139,140] name[140,146] ([146,147] num[147,148] )[148,149] )[149,150] ;[150,151] end=152
```

## parses: tree

```
Program[0,152] sourceType="module"
  body[0]: FunctionDeclaration[0,118]
    id: Identifier[9,15] name="choose"
    params: Identifier[16,21] name="value"
    body: BlockStatement[22,118]
      body[0]: IfStatement[23,48]
        test: BinaryExpression[26,35] operator="==="
          left: Identifier[26,31] name="value"
          right: Literal[34,35] value=0 raw="0"
        consequent: ReturnStatement[36,48]
          argument: Literal[43,47] raw="null"
      body[1]: VariableDeclaration[48,59] kind="let"
        declarations: VariableDeclarator[52,58]
          id: Identifier[52,58] name="result"
      body[2]: ExpressionStatement[85,104]
        expression: AssignmentExpression[85,103] operator="="
          left: Identifier[85,91] name="result"
          right: ConditionalExpression[92,103]
            test: BinaryExpression[92,99] operator=">"
              left: Identifier[92,97] name="value"
              right: Literal[98,99] value=2 raw="2"
            consequent: Literal[100,101] value=4 raw="4"
            alternate: Literal[102,103] value=5 raw="5"
      body[3]: ReturnStatement[104,117]
        argument: Identifier[111,117] name="result"
  body[1]: ExpressionStatement[118,151]
    expression: CallExpression[118,150]
      callee: MemberExpression[118,129]
        object: Identifier[118,125] name="console"
        property: Identifier[126,129] name="log"
      arguments[0]: CallExpression[130,139]
        callee: Identifier[130,136] name="choose"
        arguments: Literal[137,138] value=0 raw="0"
      arguments[1]: CallExpression[140,149]
        callee: Identifier[140,146] name="choose"
        arguments: Literal[147,148] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function choose(value) {
  if (value === 0) return null;
  let result;
  result = value > 2 ? 4 : 5;
  return result;
}
console.log(choose(0), choose(3));
```

## prints {"mode":"minify"}: code

```
function choose(value){if(value===0)return null;let result;result=value>2?4:5;return result}console.log(choose(0),choose(3));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script","format":{"comments":true,"ecma":2020}}: code

```
function choose(value){if(value===0)return null;let result;/*! retained assignment */result=value>2?4:5;return result}console.log(choose(0),choose(3));
```

## prints {"mode":"copy"}: code

```
function choose(value){if(value===0)return null;let result;/*! retained assignment */result=value>2?4:5;return result}console.log(choose(0),choose(3));

```
