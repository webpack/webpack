## tokenizes: tokens

```
const[7,12] name[13,16] =[17,18] name[19,25] .[25,26] name[26,29] ;[29,30] const[37,42] name[43,72] =[73,74] num[75,76] ;[76,77] const[84,89] name[90,112]="escapedIdentifier" =[113,114] name[115,144] /[145,146] num[147,148] ;[148,149] const[156,161] name[162,176] =[177,178] name[179,182] `[182,183] template[183,189] ${[189,191] import[191,197] ([197,198] string[198,213|199,212]="template-edge" )[213,214] }[214,215] template[215,215] `[215,216] ;[216,217] class[224,229] name[230,243] {[244,245] privateId[254,267|255,267]="privateField" =[268,269] import[270,276] ([276,277] string[277,289|278,288]="class-edge" )[289,290] ;[290,291] name[300,306] ([307,308] )[308,309] {[310,311] return[312,318] regexp[319,340|320,339]=/import\('ignored'\)/ .[340,341] name[341,345] ([345,346] string[346,348|347,347]="" )[348,349] ;[349,350] }[351,352] }[359,360] import[368,374] ([374,375] string[375,386|376,385]="nbsp-edge" )[386,387] ;[387,388] export[395,401] {[402,403] name[404,418] ,[418,419] name[420,433] }[434,435] ;[435,436] end=441
```

## parses: tree

```
Program[0,441] sourceType="module"
  body[0]: VariableDeclaration[7,30] kind="const"
    declarations: VariableDeclarator[13,29]
      id: Identifier[13,16] name="tag"
      init: MemberExpression[19,29]
        object: Identifier[19,25] name="String"
        property: Identifier[26,29] name="raw"
  body[1]: VariableDeclaration[37,77] kind="const"
    declarations: VariableDeclarator[43,76]
      id: Identifier[43,72] name="extraordinarilyLongIdentifier"
      init: Literal[75,76] value=6 raw="6"
  body[2]: VariableDeclaration[84,149] kind="const"
    declarations: VariableDeclarator[90,148]
      id: Identifier[90,112] name="escapedIdentifier"
      init: BinaryExpression[115,148] operator="/"
        left: Identifier[115,144] name="extraordinarilyLongIdentifier"
        right: Literal[147,148] value=2 raw="2"
  body[3]: VariableDeclaration[156,217] kind="const"
    declarations: VariableDeclarator[162,216]
      id: Identifier[162,176] name="templateResult"
      init: TaggedTemplateExpression[179,216]
        tag: Identifier[179,182] name="tag"
        quasi: TemplateLiteral[182,216]
          quasis[0]: TemplateElement[183,189] value={"raw":"value ","cooked":"value "}
          quasis[1]: TemplateElement[215,215] value={"raw":"","cooked":""} tail
          expressions: ImportExpression[191,214]
            source: Literal[198,213] value="template-edge" raw="'template-edge'"
  body[4]: ClassDeclaration[224,360]
    id: Identifier[230,243] name="LongClassName"
    body: ClassBody[244,360]
      body[0]: PropertyDefinition[254,291]
        key: PrivateIdentifier[254,267] name="privateField"
        value: ImportExpression[270,290]
          source: Literal[277,289] value="class-edge" raw="'class-edge'"
      body[1]: MethodDefinition[300,352] kind="method"
        key: Identifier[300,306] name="method"
        value: FunctionExpression[307,352]
          body: BlockStatement[310,352]
            body: ReturnStatement[312,350]
              argument: CallExpression[319,349]
                callee: MemberExpression[319,345]
                  object: Literal[319,340] raw="/import\\('ignored'\\)/"
                  property: Identifier[341,345] name="test"
                arguments: Literal[346,348] raw="''"
  body[5]: ExpressionStatement[368,388]
    expression: ImportExpression[368,387]
      source: Literal[375,386] value="nbsp-edge" raw="'nbsp-edge'"
  body[6]: ExportNamedDeclaration[395,436]
    specifiers[0]: ExportSpecifier[404,418]
      local: Identifier[404,418] name="templateResult"
      exported: Identifier[404,418] name="templateResult"
    specifiers[1]: ExportSpecifier[420,433]
      local: Identifier[420,433] name="LongClassName"
      exported: Identifier[420,433] name="LongClassName"
```

## prints {"mode":"beautify"}: code

```
const tag = String.raw;
const extraordinarilyLongIdentifier = 6;
const escapedIdentifier = extraordinarilyLongIdentifier / 2;
const templateResult = tag`value ${import("template-edge")}`;
class LongClassName {
  #privateField=import("class-edge");
  method() {
    return /import\('ignored'\)/.test("");
  }
}
import("nbsp-edge");
export { templateResult, LongClassName };
```

## prints {"mode":"minify"}: code

```
const tag=String.raw;const extraordinarilyLongIdentifier=6;const escapedIdentifier=extraordinarilyLongIdentifier/2;const templateResult=tag`value ${import("template-edge")}`;class LongClassName{#privateField=import("class-edge");method(){return/import\('ignored'\)/.test("")}}import("nbsp-edge");export{templateResult,LongClassName};
```

## prints {"mode":"copy"}: code

```

      const tag = String.raw;
      const extraordinarilyLongIdentifier = 6;
      const \u0065scapedIdentifier = extraordinarilyLongIdentifier / 2;
      const templateResult = tag`value ${import('template-edge')}`;
      class LongClassName {
        #privateField = import('class-edge');
        method () { return /import\('ignored'\)/.test(''); }
      }
       import('nbsp-edge');
      export { templateResult, LongClassName };
    
```
