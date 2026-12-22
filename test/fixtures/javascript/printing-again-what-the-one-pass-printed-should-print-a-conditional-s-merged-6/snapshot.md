## tokenizes: tokens

```
const[0,5] name[6,10] =[10,11] typeof[11,17] name[18,25] ==/!=/===/!==[25,28] string[28,38|29,37]="function" ;[38,39] export[39,45] const[46,51] name[52,58] =[58,59] name[59,64] ([64,65] name[65,69] ?[69,70] name[70,77] .[77,78] name[78,85] ([85,86] num[86,87] )[87,88] :[88,89] name[89,96] .[96,97] name[97,104] ([104,105] num[105,106] )[106,107] )[107,108] ;[108,109] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: VariableDeclaration[0,39] kind="const"
    declarations: VariableDeclarator[6,38]
      id: Identifier[6,10] name="flag"
      init: BinaryExpression[11,38] operator="==="
        left: UnaryExpression[11,25] prefix operator="typeof"
          argument: Identifier[18,25] name="Promise"
        right: Literal[28,38] value="function" raw="\"function\""
  body[1]: ExportNamedDeclaration[39,109]
    declaration: VariableDeclaration[46,109] kind="const"
      declarations: VariableDeclarator[52,108]
        id: Identifier[52,58] name="picked"
        init: AwaitExpression[59,108]
          argument: ConditionalExpression[65,107]
            test: Identifier[65,69] name="flag"
            consequent: CallExpression[70,88]
              callee: MemberExpression[70,85]
                object: Identifier[70,77] name="Promise"
                property: Identifier[78,85] name="resolve"
              arguments: Literal[86,87] value=4 raw="4"
            alternate: CallExpression[89,107]
              callee: MemberExpression[89,104]
                object: Identifier[89,96] name="Promise"
                property: Identifier[97,104] name="resolve"
              arguments: Literal[105,106] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
const flag = typeof Promise === "function";
export const picked = await (flag ? Promise.resolve(4) : Promise.resolve(5));
```

## prints {"mode":"minify"}: code

```
const flag=typeof Promise==="function";export const picked=await(flag?Promise.resolve(4):Promise.resolve(5));
```

## prints {"mode":"copy"}: code

```
const flag=typeof Promise==="function";export const picked=await(flag?Promise.resolve(4):Promise.resolve(5));
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
let flag="function"==typeof Promise;export const picked=await(flag?Promise.resolve(4):Promise.resolve(5));
```
