## tokenizes: tokens

```
try[0,3] {[4,5] ([7,8] function[8,16] ([17,18] )[18,19] {[20,21] return[24,30] {[31,32] name[33,34] :[34,35] num[36,37] }[38,39] ;[39,40] }[42,43] )[43,44] ([44,45] )[45,46] .[46,47] name[47,48] `[48,49] template[49,52] ${[52,54] name[54,61] .[61,62] name[62,65] ([65,66] string[66,80|67,79]="substitution" )[80,81] }[81,82] template[82,82] `[82,83] ;[83,84] }[85,86] catch[87,92] ([93,94] name[94,99] )[99,100] {[101,102] name[104,111] .[111,112] name[112,115] ([115,116] name[116,121] .[121,122] name[122,126] )[126,127] ;[127,128] }[129,130] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body: TryStatement[0,130]
    block: BlockStatement[4,86]
      body: ExpressionStatement[7,84]
        expression: TaggedTemplateExpression[7,83]
          tag: MemberExpression[7,48]
            object: CallExpression[7,46]
              callee: FunctionExpression[8,43]
                body: BlockStatement[20,43]
                  body: ReturnStatement[24,40]
                    argument: ObjectExpression[31,39]
                      properties: Property[33,37] kind="init"
                        key: Identifier[33,34] name="a"
                        value: Literal[36,37] value=1 raw="1"
            property: Identifier[47,48] name="a"
          quasi: TemplateLiteral[48,83]
            quasis[0]: TemplateElement[49,52] value={"raw":"tag","cooked":"tag"}
            quasis[1]: TemplateElement[82,82] value={"raw":"","cooked":""} tail
            expressions: CallExpression[54,81]
              callee: MemberExpression[54,65]
                object: Identifier[54,61] name="console"
                property: Identifier[62,65] name="log"
              arguments: Literal[66,80] value="substitution" raw="\"substitution\""
    handler: CatchClause[87,130]
      param: Identifier[94,99] name="error"
      body: BlockStatement[101,130]
        body: ExpressionStatement[104,128]
          expression: CallExpression[104,127]
            callee: MemberExpression[104,115]
              object: Identifier[104,111] name="console"
              property: Identifier[112,115] name="log"
            arguments: MemberExpression[116,126]
              object: Identifier[116,121] name="error"
              property: Identifier[122,126] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  (
    function () {
      return { a: 1 };
    }
  )()
    .a`tag${console.log("substitution")}`;
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
try{(function(){return{a:1}})().a`tag${console.log("substitution")}`}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
try{1`tag${console.log("substitution")}`}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":true}: code

```
try{1`tag${console.log("substitution")}`}catch(o){console.log(o.name)}
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
try{1`tag${console.log("substitution")}`}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
try{1`tag${console.log("substitution")}`}catch(o){console.log(o.name)}
```

## prints {"mode":"copy"}: code

```
try {
	(function () {
		return { a: 1 };
	})().a`tag${console.log("substitution")}`;
} catch (error) {
	console.log(error.name);
}

```
