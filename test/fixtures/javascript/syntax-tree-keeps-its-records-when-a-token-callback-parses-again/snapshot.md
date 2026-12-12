## tokenizes: tokens

```
name[0,5] function[6,14] *[14,15] name[16,21] ([21,22] name[22,23] )[23,24] {[25,26] ([28,29] {[29,30] name[31,34] name[35,36] ([36,37] )[37,38] {[39,40] return[41,47] class[48,53] name[54,55] extends[56,63] name[64,65] {[66,67] name[68,74] name[75,76] =[77,78] name[79,85] ;[85,86] name[87,88] ([88,89] name[89,90] =[91,92] name[93,99] )[99,100] {[101,102] name[103,109] ;[109,110] }[111,112] }[113,114] ;[114,115] }[116,117] ,[117,118] name[119,120] :[120,121] name[122,128] }[129,130] )[130,131] ;[131,132] }[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body: FunctionDeclaration[0,134] generator async
    id: Identifier[16,21] name="outer"
    params: Identifier[22,23] name="a"
    body: BlockStatement[25,134]
      body: ExpressionStatement[28,132]
        expression: ObjectExpression[29,130]
          properties[0]: Property[31,117] kind="get"
            key: Identifier[35,36] name="p"
            value: FunctionExpression[36,117]
              body: BlockStatement[39,117]
                body: ReturnStatement[41,115]
                  argument: ClassExpression[48,114]
                    id: Identifier[54,55] name="E"
                    superClass: Identifier[64,65] name="F"
                    body: ClassBody[66,114]
                      body[0]: PropertyDefinition[68,86] static
                        key: Identifier[75,76] name="f"
                        value: Identifier[79,85] name="marker"
                      body[1]: MethodDefinition[87,112] kind="method"
                        key: Identifier[87,88] name="m"
                        value: FunctionExpression[88,112]
                          params: AssignmentPattern[89,99]
                            left: Identifier[89,90] name="b"
                            right: Identifier[93,99] name="marker"
                          body: BlockStatement[101,112]
                            body: ExpressionStatement[103,110]
                              expression: Identifier[103,109] name="marker"
          properties[1]: Property[119,128] kind="init"
            key: Identifier[119,120] name="q"
            value: Identifier[122,128] name="marker"
```

## prints {"mode":"beautify"}: code

```
async function* outer(a) {
  (
    {
      get p() {
        return class E extends F {
          static f=marker;
          m(b = marker) {
            marker;
          }
        };
      },
      q: marker
    }
  );
}
```

## prints {"mode":"minify"}: code

```
async function*outer(a){({get p(){return class E extends F{static f=marker;m(b=marker){marker}}},q:marker})}
```

## prints {"mode":"copy"}: code

```
async function* outer(a) {
	({ get p() { return class E extends F { static f = marker; m(b = marker) { marker; } }; }, q: marker });
}

```
