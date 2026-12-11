## tokenizes: tokens

```
comment[0,9|2,9|0,2]// import[10,16] name[17,20] name[21,25] string[26,31|27,30]="foo" ;[33,34] ([34,35] {[35,36] }[36,37] )[37,38] comment[39,72|41,70|39,41]/* comment[74,114|76,114|74,76]// export[115,121] default[122,129] {[130,131] }[131,132] ;[134,135] ([135,136] {[136,137] }[137,138] )[138,139] comment[140,173|142,171|140,142]/* comment[175,215|177,215|175,177]// export[216,222] {[223,224] name[224,227] }[227,228] ;[230,231] ([231,232] {[232,233] }[233,234] )[234,235] comment[236,269|238,267|236,238]/* comment[271,311|273,311|271,273]// export[312,318] *[319,320] name[321,325] string[326,331|327,330]="foo" ;[333,334] ([334,335] {[335,336] }[336,337] )[337,338] comment[339,372|341,370|339,341]/* comment[374,414|376,414|374,376]// export[415,421] {[422,423] name[423,426] name[427,429] name[430,433] }[433,434] comment[435,439|437,439|435,437]// comment[440,444|442,444|440,442]// ;[445,446] comment[446,451|448,449|446,448]/* ([451,452] {[452,453] }[453,454] )[454,455] end=456
```

## parses: tree

```
Program[0,456] sourceType="module"
  body[0]: ImportDeclaration[10,34]
    specifiers: ImportDefaultSpecifier[17,20]
      local: Identifier[17,20] name="foo"
    source: Literal[26,31] value="foo" raw="\"foo\""
  body[1]: ExpressionStatement[34,38]
    expression: ObjectExpression[35,37]
  body[2]: ExportDefaultDeclaration[115,135]
    declaration: ObjectExpression[130,132]
  body[3]: ExpressionStatement[135,139]
    expression: ObjectExpression[136,138]
  body[4]: ExportNamedDeclaration[216,231]
    specifiers: ExportSpecifier[224,227]
      local: Identifier[224,227] name="foo"
      exported: Identifier[224,227] name="foo"
  body[5]: ExpressionStatement[231,235]
    expression: ObjectExpression[232,234]
  body[6]: ExportAllDeclaration[312,334]
    source: Literal[326,331] value="foo" raw="'foo'"
  body[7]: ExpressionStatement[334,338]
    expression: ObjectExpression[335,337]
  body[8]: ExportNamedDeclaration[415,446]
    specifiers: ExportSpecifier[423,433]
      local: Identifier[423,426] name="foo"
      exported: Identifier[430,433] name="bar"
  body[9]: ExpressionStatement[451,455]
    expression: ObjectExpression[452,454]
```

## prints {"mode":"beautify"}: code

```
import foo from "foo";
({});
export default {};
({});
export { foo };
({});
export * from "foo";
({});
export { foo as bar };
({});
```

## prints {"mode":"minify"}: code

```
import foo from"foo";({});export default{};({});export{foo};({});export*from"foo";({});export{foo as bar};({});
```

## prints {"mode":"copy"}: code

```
// #10870
import foo from "foo"

;({}) /* Should preserve line before */

////////////////////////////////////////
export default {}

;({}) /* Should preserve line before */

////////////////////////////////////////
export {foo}

;({}) /* Should preserve line before */

////////////////////////////////////////
export * from 'foo'

;({}) /* Should preserve line before */

////////////////////////////////////////
export {foo as bar} // 1
// 2
;/*3*/({})

```
