## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] name[14,19] :[19,20] num[21,22] ,[22,23] name[24,30] :[30,31] num[32,33] }[34,35] ;[35,36] name[37,44] .[44,45] name[45,48] ([48,49] function[49,57] ([58,59] name[59,65] )[65,66] {[67,68] return[70,76] {[77,78] name[79,83] :[83,84] name[85,91] .[91,92] name[92,97] ,[97,98] name[99,104] :[104,105] name[106,112] .[112,113] name[113,119] }[120,121] ;[121,122] var[124,127] name[128,133] ;[133,134] }[135,136] ([136,137] name[137,142] )[142,143] )[143,144] ;[144,145] end=146
```

## parses: tree

```
Program[0,146] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="var"
    declarations: VariableDeclarator[4,35]
      id: Identifier[4,9] name="input"
      init: ObjectExpression[12,35]
        properties[0]: Property[14,22] kind="init"
          key: Identifier[14,19] name="first"
          value: Literal[21,22] value=1 raw="1"
        properties[1]: Property[24,33] kind="init"
          key: Identifier[24,30] name="second"
          value: Literal[32,33] value=2 raw="2"
  body[1]: ExpressionStatement[37,145]
    expression: CallExpression[37,144]
      callee: MemberExpression[37,48]
        object: Identifier[37,44] name="console"
        property: Identifier[45,48] name="log"
      arguments: CallExpression[49,143]
        callee: FunctionExpression[49,136]
          params: Identifier[59,65] name="record"
          body: BlockStatement[67,136]
            body[0]: ReturnStatement[70,122]
              argument: ObjectExpression[77,121]
                properties[0]: Property[79,97] kind="init"
                  key: Identifier[79,83] name="left"
                  value: MemberExpression[85,97]
                    object: Identifier[85,91] name="record"
                    property: Identifier[92,97] name="first"
                properties[1]: Property[99,119] kind="init"
                  key: Identifier[99,104] name="right"
                  value: MemberExpression[106,119]
                    object: Identifier[106,112] name="record"
                    property: Identifier[113,119] name="second"
            body[1]: VariableDeclaration[124,134] kind="var"
              declarations: VariableDeclarator[128,133]
                id: Identifier[128,133] name="input"
        arguments: Identifier[137,142] name="input"
```

## prints {"mode":"beautify"}: code

```
var input = { first: 1, second: 2 };
console.log(
  function (record) {
    return { left: record.first, right: record.second };
    var input;
  }(input)
);
```

## prints {"mode":"minify"}: code

```
var input={first:1,second:2};console.log(function(record){return{left:record.first,right:record.second};var input}(input));
```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"inline":true,"pure_getters":"strict","reduce_vars":true,"toplevel":true,"unused":true},"mangle":false}: code

```
console.log({left:1,right:2});
```

## prints {"mode":"copy"}: code

```
var input = { first: 1, second: 2 };
console.log(function (record) {
	return { left: record.first, right: record.second };
	var input;
}(input));

```
