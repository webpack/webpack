## tokenizes: tokens

```
comment[0,80|2,80|0,2]// {[81,82] name[84,89] name[90,98] =[99,100] {[101,102] name[103,108] :[108,109] name[110,115] ([115,116] num[116,117] )[117,118] ,[118,119] name[120,126] :[126,127] name[128,133] ([133,134] num[134,135] )[135,136] }[137,138] ;[138,139] name[141,144] ([144,145] name[145,153] .[153,154] name[154,159] ,[159,160] name[161,169] .[169,170] name[170,176] )[176,177] ;[177,178] }[179,180] end=181
```

## parses: tree

```
Program[0,181] sourceType="module"
  body: BlockStatement[81,180]
    body[0]: VariableDeclaration[84,139] kind="using"
      declarations: VariableDeclarator[90,138]
        id: Identifier[90,98] name="resource"
        init: ObjectExpression[101,138]
          properties[0]: Property[103,118] kind="init"
            key: Identifier[103,108] name="first"
            value: CallExpression[110,118]
              callee: Identifier[110,115] name="value"
              arguments: Literal[116,117] value=1 raw="1"
          properties[1]: Property[120,136] kind="init"
            key: Identifier[120,126] name="second"
            value: CallExpression[128,136]
              callee: Identifier[128,133] name="value"
              arguments: Literal[134,135] value=2 raw="2"
    body[1]: ExpressionStatement[141,178]
      expression: CallExpression[141,177]
        callee: Identifier[141,144] name="log"
        arguments[0]: MemberExpression[145,159]
          object: Identifier[145,153] name="resource"
          property: Identifier[154,159] name="first"
        arguments[1]: MemberExpression[161,176]
          object: Identifier[161,169] name="resource"
          property: Identifier[170,176] name="second"
```

## prints {"mode":"beautify"}: code

```
{
  using resource = { first: value(1), second: value(2) };
  log(resource.first, resource.second);
}
```

## prints {"mode":"minify"}: code

```
{using resource={first:value(1),second:value(2)};log(resource.first,resource.second)}
```

## prints {"mode":"minify","mangle":true}: code

```
{using e={first:value(1),second:value(2)};log(e.first,e.second)}
```

## prints {"mode":"copy"}: code

```
// Disposing hands the object to an inherited disposer, which can list its keys.
{
	using resource = { first: value(1), second: value(2) };
	log(resource.first, resource.second);
}

```
