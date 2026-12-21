## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,26] =[27,28] string[29,50|30,49]="{globalThis.flag=1}" ;[50,51] name[53,60] .[60,61] name[61,64] ([64,65] string[65,69|66,68]="%s" ,[69,70] `[71,72] template[72,72] ${[72,74] name[74,84] .[84,85] name[85,89] }[89,90] template[90,96] ${[96,98] name[98,102] }[102,103] template[103,108] `[108,109] ,[109,110] name[111,121] .[121,122] name[122,126] )[126,127] ;[127,128] }[129,130] )[130,131] ([131,132] )[132,133] ;[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body: ExpressionStatement[0,134]
    expression: CallExpression[0,133]
      callee: FunctionExpression[1,130]
        body: BlockStatement[13,130]
          body[0]: VariableDeclaration[16,51] kind="const"
            declarations: VariableDeclarator[22,50]
              id: Identifier[22,26] name="text"
              init: Literal[29,50] value="{globalThis.flag=1}" raw="\"{globalThis.flag=1}\""
          body[1]: ExpressionStatement[53,128]
            expression: CallExpression[53,127]
              callee: MemberExpression[53,64]
                object: Identifier[53,60] name="console"
                property: Identifier[61,64] name="log"
              arguments[0]: Literal[65,69] value="%s" raw="\"%s\""
              arguments[1]: TemplateLiteral[71,109]
                quasis[0]: TemplateElement[72,72] value={"raw":"","cooked":""}
                quasis[1]: TemplateElement[90,96] value={"raw":" has $","cooked":" has $"}
                quasis[2]: TemplateElement[103,108] value={"raw":" left","cooked":" left"} tail
                expressions[0]: MemberExpression[74,89]
                  object: Identifier[74,84] name="globalThis"
                  property: Identifier[85,89] name="name"
                expressions[1]: Identifier[98,102] name="text"
              arguments[2]: MemberExpression[111,126]
                object: Identifier[111,121] name="globalThis"
                property: Identifier[122,126] name="flag"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const text = "{globalThis.flag=1}";
    console.log("%s", `${globalThis.name} has $${text} left`, globalThis.flag);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const text="{globalThis.flag=1}";console.log("%s",`${globalThis.name} has $${text} left`,globalThis.flag)})();
```

## prints {"mode":"copy"}: code

```
(function () {
	const text = "{globalThis.flag=1}";
	console.log("%s", `${globalThis.name} has $${text} left`, globalThis.flag);
})();

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log("%s",`${globalThis.name} has \${globalThis.flag=1} left`,globalThis.flag);
```
