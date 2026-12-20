## tokenizes: tokens

```
export[0,6] const[7,12] name[13,26] =[27,28] name[29,35] .[35,36] name[36,42] `[42,43] template[43,46] ${[46,48] name[48,52] }[52,53] template[53,56] ${[56,58] name[58,63] }[63,64] template[64,67] ${[67,69] name[69,75] }[75,76] template[76,79] ${[79,81] name[81,86] }[86,87] template[87,90] ${[90,92] name[92,98] }[98,99] template[99,102] ${[102,104] name[104,112] }[112,113] template[113,116] ${[116,118] name[118,125] }[125,126] template[126,129] ${[129,131] name[131,137] }[137,138] template[138,141] ${[141,143] name[143,150] }[150,151] template[151,152] `[152,153] ;[153,154] export[156,162] const[163,168] name[169,183] =[184,185] name[186,192] .[192,193] name[193,199] `[199,200] template[200,203] ${[203,205] name[205,209] }[209,210] template[210,211] ${[211,213] name[213,218] }[218,219] template[219,220] ${[220,222] name[222,228] }[228,229] template[229,230] ${[230,232] name[232,237] }[237,238] template[238,239] ${[239,241] name[241,247] }[247,248] template[248,249] ${[249,251] name[251,259] }[259,260] template[260,261] ${[261,263] name[263,270] }[270,271] template[271,272] ${[272,274] name[274,280] }[280,281] template[281,282] ${[282,284] name[284,291] }[291,292] template[292,293] `[293,294] ;[294,295] end=296
```

## parses: tree

```
Program[0,296] sourceType="module"
  body[0]: ExportNamedDeclaration[0,154]
    declaration: VariableDeclaration[7,154] kind="const"
      declarations: VariableDeclarator[13,153]
        id: Identifier[13,26] name="ButtonWrapper"
        init: TaggedTemplateExpression[29,153]
          tag: MemberExpression[29,42]
            object: Identifier[29,35] name="styled"
            property: Identifier[36,42] name="button"
          quasi: TemplateLiteral[42,153]
            quasis[0]: TemplateElement[43,46] value={"raw":"\n  ","cooked":"\n  "}
            quasis[1]: TemplateElement[53,56] value={"raw":"\n  ","cooked":"\n  "}
            quasis[2]: TemplateElement[64,67] value={"raw":"\n  ","cooked":"\n  "}
            quasis[3]: TemplateElement[76,79] value={"raw":"\n  ","cooked":"\n  "}
            quasis[4]: TemplateElement[87,90] value={"raw":"\n  ","cooked":"\n  "}
            quasis[5]: TemplateElement[99,102] value={"raw":"\n  ","cooked":"\n  "}
            quasis[6]: TemplateElement[113,116] value={"raw":"\n  ","cooked":"\n  "}
            quasis[7]: TemplateElement[126,129] value={"raw":"\n  ","cooked":"\n  "}
            quasis[8]: TemplateElement[138,141] value={"raw":"\n  ","cooked":"\n  "}
            quasis[9]: TemplateElement[151,152] value={"raw":"\n","cooked":"\n"} tail
            expressions[0]: Identifier[48,52] name="base"
            expressions[1]: Identifier[58,63] name="hover"
            expressions[2]: Identifier[69,75] name="opaque"
            expressions[3]: Identifier[81,86] name="block"
            expressions[4]: Identifier[92,98] name="active"
            expressions[5]: Identifier[104,112] name="disabled"
            expressions[6]: Identifier[118,125] name="outline"
            expressions[7]: Identifier[131,137] name="dashed"
            expressions[8]: Identifier[143,150] name="spacing"
  body[1]: ExportNamedDeclaration[156,295]
    declaration: VariableDeclaration[163,295] kind="const"
      declarations: VariableDeclarator[169,294]
        id: Identifier[169,183] name="ButtonWrapper2"
        init: TaggedTemplateExpression[186,294]
          tag: MemberExpression[186,199]
            object: Identifier[186,192] name="styled"
            property: Identifier[193,199] name="button"
          quasi: TemplateLiteral[199,294]
            quasis[0]: TemplateElement[200,203] value={"raw":"\n  ","cooked":"\n  "}
            quasis[1]: TemplateElement[210,211] value={"raw":" ","cooked":" "}
            quasis[2]: TemplateElement[219,220] value={"raw":" ","cooked":" "}
            quasis[3]: TemplateElement[229,230] value={"raw":" ","cooked":" "}
            quasis[4]: TemplateElement[238,239] value={"raw":" ","cooked":" "}
            quasis[5]: TemplateElement[248,249] value={"raw":" ","cooked":" "}
            quasis[6]: TemplateElement[260,261] value={"raw":" ","cooked":" "}
            quasis[7]: TemplateElement[271,272] value={"raw":" ","cooked":" "}
            quasis[8]: TemplateElement[281,282] value={"raw":" ","cooked":" "}
            quasis[9]: TemplateElement[292,293] value={"raw":"\n","cooked":"\n"} tail
            expressions[0]: Identifier[205,209] name="base"
            expressions[1]: Identifier[213,218] name="hover"
            expressions[2]: Identifier[222,228] name="opaque"
            expressions[3]: Identifier[232,237] name="block"
            expressions[4]: Identifier[241,247] name="active"
            expressions[5]: Identifier[251,259] name="disabled"
            expressions[6]: Identifier[263,270] name="outline"
            expressions[7]: Identifier[274,280] name="dashed"
            expressions[8]: Identifier[284,291] name="spacing"
```

## prints {"mode":"beautify"}: code

```
export const ButtonWrapper = styled.button`
  ${base}
  ${hover}
  ${opaque}
  ${block}
  ${active}
  ${disabled}
  ${outline}
  ${dashed}
  ${spacing}
`;

export const ButtonWrapper2 = styled.button`
  ${base} ${hover} ${opaque} ${block} ${active} ${disabled} ${outline} ${dashed} ${spacing}
`;
```

## prints {"mode":"minify"}: code

```
export const ButtonWrapper=styled.button`
  ${base}
  ${hover}
  ${opaque}
  ${block}
  ${active}
  ${disabled}
  ${outline}
  ${dashed}
  ${spacing}
`;export const ButtonWrapper2=styled.button`
  ${base} ${hover} ${opaque} ${block} ${active} ${disabled} ${outline} ${dashed} ${spacing}
`;
```

## prints {"mode":"copy"}: code

```
export const ButtonWrapper = styled.button`
  ${base}
  ${hover}
  ${opaque}
  ${block}
  ${active}
  ${disabled}
  ${outline}
  ${dashed}
  ${spacing}
`;

export const ButtonWrapper2 = styled.button`
  ${base} ${hover} ${opaque} ${block} ${active} ${disabled} ${outline} ${dashed} ${spacing}
`;

```
