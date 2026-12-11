## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] ([17,18] name[18,19] ,[19,20] name[21,22] )[22,23] =>[24,26] {[27,28] const[29,34] name[35,36] =[37,38] name[39,40] ?.[40,42] name[42,45] ([45,46] string[46,52|47,51]="type" )[52,53] ;[53,54] name[55,56] &&[57,59] ([60,61] name[61,62] =[63,64] name[65,66] .[66,67] name[67,71] ([71,72] num[72,73] )[73,74] )[74,75] }[76,77] ;[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ExportNamedDeclaration[0,78]
    declaration: VariableDeclaration[7,78] kind="const"
      declarations: VariableDeclarator[13,77]
        id: Identifier[13,14] name="h"
        init: ArrowFunctionExpression[17,77]
          params[0]: Identifier[18,19] name="e"
          params[1]: Identifier[21,22] name="t"
          body: BlockStatement[27,77]
            body[0]: VariableDeclaration[29,54] kind="const"
              declarations: VariableDeclarator[35,53]
                id: Identifier[35,36] name="y"
                init: ChainExpression[39,53]
                  expression: CallExpression[39,53]
                    callee: MemberExpression[39,45] optional
                      object: Identifier[39,40] name="t"
                      property: Identifier[42,45] name="get"
                    arguments: Literal[46,52] value="type" raw="\"type\""
            body[1]: ExpressionStatement[55,75]
              expression: LogicalExpression[55,75] operator="&&"
                left: Identifier[55,56] name="y"
                right: AssignmentExpression[61,74] operator="="
                  left: Identifier[61,62] name="o"
                  right: CallExpression[65,74]
                    callee: MemberExpression[65,71]
                      object: Identifier[65,66] name="o"
                      property: Identifier[67,71] name="push"
                    arguments: Literal[72,73] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export const h =
  (e, t) => {
    const y = t?.get("type");
    y && (o = o.push(1));
  };
```

## prints {"mode":"minify"}: code

```
export const h=(e,t)=>{const y=t?.get("type");y&&(o=o.push(1))};
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export const h=(t,e)=>{e?.get("type")&&(o=o.push(1))};
```

## prints {"mode":"copy"}: code

```
export const h = (e, t) => { const y = t?.get("type"); y && (o = o.push(1)) };
```
