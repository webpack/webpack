## tokenizes: tokens

```
try[0,3] {[4,5] new[6,9] name[10,21] ([21,22] num[22,23] ,[23,24] {[25,26] name[27,40] :[40,41] num[42,43] }[44,45] )[45,46] ;[46,47] name[48,58] .[58,59] name[59,65] =[66,67] string[68,72|69,71]="ok" ;[72,73] }[74,75] catch[76,81] ([82,83] name[83,88] )[88,89] {[90,91] name[92,102] .[102,103] name[103,109] =[110,111] name[112,117] .[117,118] name[118,122] ;[122,123] }[124,125] end=126
```

## parses: tree

```
Program[0,126] sourceType="module"
  body: TryStatement[0,125]
    block: BlockStatement[4,75]
      body[0]: ExpressionStatement[6,47]
        expression: NewExpression[6,46]
          callee: Identifier[10,21] name="ArrayBuffer"
          arguments[0]: Literal[22,23] value=4 raw="4"
          arguments[1]: ObjectExpression[25,45]
            properties: Property[27,43] kind="init"
              key: Identifier[27,40] name="maxByteLength"
              value: Literal[42,43] value=1 raw="1"
      body[1]: ExpressionStatement[48,73]
        expression: AssignmentExpression[48,72] operator="="
          left: MemberExpression[48,65]
            object: Identifier[48,58] name="globalThis"
            property: Identifier[59,65] name="result"
          right: Literal[68,72] value="ok" raw="\"ok\""
    handler: CatchClause[76,125]
      param: Identifier[83,88] name="error"
      body: BlockStatement[90,125]
        body: ExpressionStatement[92,123]
          expression: AssignmentExpression[92,122] operator="="
            left: MemberExpression[92,109]
              object: Identifier[92,102] name="globalThis"
              property: Identifier[103,109] name="result"
            right: MemberExpression[112,122]
              object: Identifier[112,117] name="error"
              property: Identifier[118,122] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  new ArrayBuffer(4, { maxByteLength: 1 });
  globalThis.result = "ok";
} catch (error) {
  globalThis.result = error.name;
}
```

## prints {"mode":"minify"}: code

```
try{new ArrayBuffer(4,{maxByteLength:1});globalThis.result="ok"}catch(error){globalThis.result=error.name}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
try{new ArrayBuffer(4,{maxByteLength:1}),globalThis.result=`ok`}catch(e){globalThis.result=e.name}
```

## prints {"mode":"copy"}: code

```
try { new ArrayBuffer(4, { maxByteLength: 1 }); globalThis.result = "ok"; }
catch (error) { globalThis.result = error.name; }

```
