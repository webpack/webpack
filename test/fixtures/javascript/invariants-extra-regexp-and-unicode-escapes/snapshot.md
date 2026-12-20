## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] regexp[11,51|12,49|50,51]=/^(?<word>\p{Letter}+)-(?<id>\d{2,4})$/u ;[51,52] const[53,58] name[59,66] =[67,68] name[69,71] .[71,72] name[72,76] ([76,77] string[77,89|78,88]="alpha-1234" )[89,90] ;[90,91] const[93,98] name[99,102] =[103,104] name[105,111] .[111,112] name[112,115] `[115,116] template[116,127]="🚀\n" ${[127,129] name[129,136] ?.[136,138] name[138,144] ?.[144,146] name[146,150] ??[151,153] string[154,157|155,156]="x" }[157,158] template[158,158] `[158,159] ;[159,160] const[161,166] name[167,170] =[171,172] string[173,191|174,190]="ABC" ;[191,192] export[194,200] {[201,202] name[203,206] ,[206,207] name[208,215] ,[215,216] name[217,220] }[221,222] ;[222,223] end=224
```

## parses: tree

```
Program[0,224] sourceType="module"
  body[0]: VariableDeclaration[0,52] kind="const"
    declarations: VariableDeclarator[6,51]
      id: Identifier[6,8] name="re"
      init: Literal[11,51] raw="/^(?<word>\\p{Letter}+)-(?<id>\\d{2,4})$/u"
  body[1]: VariableDeclaration[53,91] kind="const"
    declarations: VariableDeclarator[59,90]
      id: Identifier[59,66] name="matches"
      init: CallExpression[69,90]
        callee: MemberExpression[69,76]
          object: Identifier[69,71] name="re"
          property: Identifier[72,76] name="exec"
        arguments: Literal[77,89] value="alpha-1234" raw="\"alpha-1234\""
  body[2]: VariableDeclaration[93,160] kind="const"
    declarations: VariableDeclarator[99,159]
      id: Identifier[99,102] name="tpl"
      init: TaggedTemplateExpression[105,159]
        tag: MemberExpression[105,115]
          object: Identifier[105,111] name="String"
          property: Identifier[112,115] name="raw"
        quasi: TemplateLiteral[115,159]
          quasis[0]: TemplateElement[116,127] value={"raw":"\\u{1F680}\\n","cooked":"🚀\n"}
          quasis[1]: TemplateElement[158,158] value={"raw":"","cooked":""} tail
          expressions: LogicalExpression[129,157] operator="??"
            left: ChainExpression[129,150]
              expression: MemberExpression[129,150] optional
                object: MemberExpression[129,144] optional
                  object: Identifier[129,136] name="matches"
                  property: Identifier[138,144] name="groups"
                property: Identifier[146,150] name="word"
            right: Literal[154,157] value="x" raw="\"x\""
  body[3]: VariableDeclaration[161,192] kind="const"
    declarations: VariableDeclarator[167,191]
      id: Identifier[167,170] name="hex"
      init: Literal[173,191] value="ABC" raw="\"\\x41\\u0042\\u{43}\""
  body[4]: ExportNamedDeclaration[194,223]
    specifiers[0]: ExportSpecifier[203,206]
      local: Identifier[203,206] name="hex"
      exported: Identifier[203,206] name="hex"
    specifiers[1]: ExportSpecifier[208,215]
      local: Identifier[208,215] name="matches"
      exported: Identifier[208,215] name="matches"
    specifiers[2]: ExportSpecifier[217,220]
      local: Identifier[217,220] name="tpl"
      exported: Identifier[217,220] name="tpl"
```

## prints {"mode":"beautify"}: code

```
const re = /^(?<word>\p{Letter}+)-(?<id>\d{2,4})$/u;
const matches = re.exec("alpha-1234");

const tpl = String.raw`\u{1F680}\n${matches?.groups?.word ?? "x"}`;
const hex = "ABC";

export { hex, matches, tpl };
```

## prints {"mode":"minify"}: code

```
const re=/^(?<word>\p{Letter}+)-(?<id>\d{2,4})$/u;const matches=re.exec("alpha-1234");const tpl=String.raw`\u{1F680}\n${matches?.groups?.word??"x"}`;const hex="ABC";export{hex,matches,tpl};
```

## prints {"mode":"copy"}: code

```
const re = /^(?<word>\p{Letter}+)-(?<id>\d{2,4})$/u;
const matches = re.exec("alpha-1234");

const tpl = String.raw`\u{1F680}\n${matches?.groups?.word ?? "x"}`;
const hex = "\x41\u0042\u{43}";

export { hex, matches, tpl };

```
