## tokenizes: tokens

```
comment[0,78|2,78|0,2]// name[79,86] .[86,87] name[87,90] ([90,91] ([93,94] function[94,102] ([103,104] )[104,105] {[106,107] var[110,113] name[114,123] ;[123,124] return[127,133] name[134,140] .[140,141] name[141,145] ([145,146] {[146,147] [[148,149] name[149,158] ][158,159] :[159,160] num[161,162] }[163,164] )[164,165] ;[165,166] }[168,169] )[169,170] ([170,171] )[171,172] )[173,174] ;[174,175] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body: ExpressionStatement[79,175]
    expression: CallExpression[79,174]
      callee: MemberExpression[79,90]
        object: Identifier[79,86] name="console"
        property: Identifier[87,90] name="log"
      arguments: CallExpression[93,172]
        callee: FunctionExpression[94,169]
          body: BlockStatement[106,169]
            body[0]: VariableDeclaration[110,124] kind="var"
              declarations: VariableDeclarator[114,123]
                id: Identifier[114,123] name="unsetName"
            body[1]: ReturnStatement[127,166]
              argument: CallExpression[134,165]
                callee: MemberExpression[134,145]
                  object: Identifier[134,140] name="Object"
                  property: Identifier[141,145] name="keys"
                arguments: ObjectExpression[146,164]
                  properties: Property[148,162] computed kind="init"
                    key: Identifier[149,158] name="unsetName"
                    value: Literal[161,162] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function () {
    var unsetName;
    return Object.keys({ [unsetName]: 1 });
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(function(){var unsetName;return Object.keys({[unsetName]:1})}());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log(function(){return["undefined"]}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(function(){return["undefined"]}());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
console.log(function(){return["undefined"]}());
```

## prints {"mode":"copy"}: code

```
// `Object.keys` of a computed key a name nothing sets reads keys `undefined`.
console.log(
	(function () {
		var unsetName;
		return Object.keys({ [unsetName]: 1 });
	})()
);

```
