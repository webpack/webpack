## tokenizes: tokens

```
import[0,6] name[7,9] name[10,14] string[15,18|16,17]="a" ;[18,19] export[20,26] {[27,28] name[29,31] name[32,34] name[35,37] }[38,39] ;[39,40] export[41,47] class[48,53] name[54,58] extends[59,66] name[67,69] {[70,71] }[71,72] export[73,79] const[80,85] name[86,91] =[92,93] name[94,96] in[97,99] name[100,105] ;[105,106] for[107,110] ([111,112] const[112,117] name[118,122] name[123,125] name[126,131] )[131,132] name[133,134] ([134,135] name[135,139] instanceof[140,150] name[151,153] ,[153,154] typeof[155,161] name[162,164] )[164,165] ;[165,166] export[167,173] default[174,181] name[182,187] ([188,189] )[189,190] =>[191,193] name[194,199] name[200,202] ;[202,203] end=204
```

## parses: tree

```
Program[0,204] sourceType="module"
  body[0]: ImportDeclaration[0,19]
    specifiers: ImportDefaultSpecifier[7,9]
      local: Identifier[7,9] name="𠮷"
    source: Literal[15,18] value="a" raw="\"a\""
  body[1]: ExportNamedDeclaration[20,40]
    specifiers: ExportSpecifier[29,37]
      local: Identifier[29,31] name="𠮷"
      exported: Identifier[35,37] name="𠮶"
  body[2]: ExportNamedDeclaration[41,72]
    declaration: ClassDeclaration[48,72]
      id: Identifier[54,58] name="𠮶𠮷"
      superClass: Identifier[67,69] name="𠮷"
      body: ClassBody[70,72]
  body[3]: ExportNamedDeclaration[73,106]
    declaration: VariableDeclaration[80,106] kind="const"
      declarations: VariableDeclarator[86,105]
        id: Identifier[86,91] name="found"
        init: BinaryExpression[94,105] operator="in"
          left: Identifier[94,96] name="𠮷"
          right: Identifier[100,105] name="found"
  body[4]: ForOfStatement[107,166]
    left: VariableDeclaration[112,122] kind="const"
      declarations: VariableDeclarator[118,122]
        id: Identifier[118,122] name="𠮷𠮷"
    right: Identifier[126,131] name="found"
    body: ExpressionStatement[133,166]
      expression: CallExpression[133,165]
        callee: Identifier[133,134] name="f"
        arguments[0]: BinaryExpression[135,153] operator="instanceof"
          left: Identifier[135,139] name="𠮷𠮷"
          right: Identifier[151,153] name="𠮷"
        arguments[1]: UnaryExpression[155,164] prefix operator="typeof"
          argument: Identifier[162,164] name="𠮷"
  body[5]: ExportDefaultDeclaration[167,203]
    declaration: ArrowFunctionExpression[182,202] expression async
      body: AwaitExpression[194,202]
        argument: Identifier[200,202] name="𠮷"
```

## prints {"mode":"beautify"}: code

```
import 𠮷 from "a";
export { 𠮷 as 𠮶 };
export class 𠮶𠮷 extends 𠮷 {}
export const found = 𠮷 in found;
for (const 𠮷𠮷 of found) f(𠮷𠮷 instanceof 𠮷, typeof 𠮷);
export default async () => await 𠮷;
```

## prints {"mode":"minify"}: code

```
import 𠮷 from"a";export{𠮷 as 𠮶};export class 𠮶𠮷 extends 𠮷{}export const found=𠮷 in found;for(const 𠮷𠮷 of found)f(𠮷𠮷 instanceof 𠮷,typeof 𠮷);export default async()=>await 𠮷;
```

## prints {"mode":"copy"}: code

```
import 𠮷 from "a";
export { 𠮷 as 𠮶 };
export class 𠮶𠮷 extends 𠮷 {}
export const found = 𠮷 in found;
for (const 𠮷𠮷 of found) f(𠮷𠮷 instanceof 𠮷, typeof 𠮷);
export default async () => await 𠮷;

```
