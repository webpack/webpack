## tokenizes: tokens

```
name[0,12] .[12,13] name[13,26] ([26,27] name[30,38] ,[38,39] false[42,47] ,[47,48] comment[49,65|51,65|49,51]// false[68,73] ,[73,74] comment[75,100|77,100|75,77]// false[103,108] ,[108,109] comment[110,128|112,128|110,112]// ([131,132] name[132,137] ,[137,138] name[139,149] ,[149,150] name[151,169] )[169,170] =>[171,173] {[174,175] return[180,186] num[187,188] }[191,192] ,[192,193] )[194,195] ;[195,196] end=197
```

## parses: tree

```
Program[0,197] sourceType="module"
  body: ExpressionStatement[0,196]
    expression: CallExpression[0,195]
      callee: MemberExpression[0,26]
        object: Identifier[0,12] name="runtimeAgent"
        property: Identifier[13,26] name="getProperties"
      arguments[0]: Identifier[30,38] name="objectId"
      arguments[1]: Literal[42,47] value=false raw="false"
      arguments[2]: Literal[68,73] value=false raw="false"
      arguments[3]: Literal[103,108] value=false raw="false"
      arguments[4]: ArrowFunctionExpression[131,192]
        params[0]: Identifier[132,137] name="error"
        params[1]: Identifier[139,149] name="properties"
        params[2]: Identifier[151,169] name="internalProperties"
        body: BlockStatement[174,192]
          body: ReturnStatement[180,188]
            argument: Literal[187,188] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
runtimeAgent.getProperties(
  objectId,
  false,
  false,
  false,
  (error, properties, internalProperties) => 1
);
```

## prints {"mode":"minify"}: code

```
runtimeAgent.getProperties(objectId,false,false,false,(error,properties,internalProperties)=>1);
```

## prints {"mode":"copy"}: code

```
runtimeAgent.getProperties(
  objectId,
  false, // ownProperties
  false, // accessorPropertiesOnly
  false, // generatePreview
  (error, properties, internalProperties) => {
    return 1
  },
);

```
