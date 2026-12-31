## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] *[10,11] name[12,14] name[15,16] name[17,21] string[22,25|23,24]="c" with[26,30] {[31,32] name[33,37] :[37,38] string[39,45|40,44]="json" }[46,47] ;[47,48] export[49,55] {[56,57] name[58,59] }[60,61] ;[61,62] export[63,69] *[70,71] name[72,76] string[77,80|78,79]="d" ;[80,81] class[82,87] name[88,89] {[90,91] privateId[92,94|93,94]="f" =[95,96] num[97,98] ;[98,99] name[100,106] {[107,108] super[109,114] .[114,115] name[115,116] ?.[116,118] ([118,119] )[119,120] ;[120,121] }[122,123] }[124,125] name[126,131] :[131,132] for[133,136] name[137,142] ([143,144] const[144,149] [[150,151] name[151,152] ,[152,153] ...[154,157] name[157,158] ][158,159] name[160,162] name[163,164] )[164,165] {[166,167] break[168,173] name[174,179] ;[179,180] }[181,182] import[183,189] .[189,190] name[190,194] ;[194,195] `[196,197] template[197,198] ${[198,200] name[200,201] }[201,202] template[202,202] `[202,203] ;[203,204] end=204
```

## parses: tree

```
Program[0,204] sourceType="module"
  body[0]: ImportDeclaration[0,48]
    specifiers[0]: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    specifiers[1]: ImportNamespaceSpecifier[10,16]
      local: Identifier[15,16] name="b"
    source: Literal[22,25] value="c" raw="'c'"
    attributes: ImportAttribute[33,45]
      key: Identifier[33,37] name="type"
      value: Literal[39,45] value="json" raw="'json'"
  body[1]: ExportNamedDeclaration[49,62]
    specifiers: ExportSpecifier[58,59]
      local: Identifier[58,59] name="a"
      exported: Identifier[58,59] name="a"
  body[2]: ExportAllDeclaration[63,81]
    source: Literal[77,80] value="d" raw="'d'"
  body[3]: ClassDeclaration[82,125]
    id: Identifier[88,89] name="E"
    body: ClassBody[90,125]
      body[0]: PropertyDefinition[92,99]
        key: PrivateIdentifier[92,94] name="f"
        value: Literal[97,98] value=1 raw="1"
      body[1]: StaticBlock[100,123]
        body: ExpressionStatement[109,121]
          expression: ChainExpression[109,120]
            expression: CallExpression[109,120] optional
              callee: MemberExpression[109,116]
                object: Super[109,114]
                property: Identifier[115,116] name="g"
  body[4]: LabeledStatement[126,182]
    label: Identifier[126,131] name="label"
    body: ForOfStatement[133,182] await
      left: VariableDeclaration[144,159] kind="const"
        declarations: VariableDeclarator[150,159]
          id: ArrayPattern[150,159]
            elements[0]: Identifier[151,152] name="h"
            elements[1]: RestElement[154,158]
              argument: Identifier[157,158] name="i"
      right: Identifier[163,164] name="j"
      body: BlockStatement[166,182]
        body: BreakStatement[168,180]
          label: Identifier[174,179] name="label"
  body[5]: ExpressionStatement[183,195]
    expression: MetaProperty[183,194]
      meta: Identifier[183,189] name="import"
      property: Identifier[190,194] name="meta"
  body[6]: ExpressionStatement[196,204]
    expression: TemplateLiteral[196,203]
      quasis[0]: TemplateElement[197,198] value={"raw":"k","cooked":"k"}
      quasis[1]: TemplateElement[202,202] value={"raw":"","cooked":""} tail
      expressions: Identifier[200,201] name="l"
```

## prints {"mode":"beautify"}: code

```
import a, * as b from "c" with { type: "json" };
export { a };
export * from "d";
class E {
  #f=1;
  static {
    super.g?.();
  }
}
label: for await (const [h, ...i] of j) {
  break label;
}
import.meta;
`k${l}`;
```

## prints {"mode":"minify"}: code

```
import a,*as b from"c"with{type:"json"};export{a};export*from"d";class E{#f=1;static{super.g?.()}}label:for await(const[h,...i]of j){break label}import.meta;`k${l}`;
```

## prints {"mode":"copy"}: code

```
import a, * as b from 'c' with { type: 'json' }; export { a }; export * from 'd'; class E { #f = 1; static { super.g?.(); } } label: for await (const [h, ...i] of j) { break label; } import.meta; `k${l}`;
```
