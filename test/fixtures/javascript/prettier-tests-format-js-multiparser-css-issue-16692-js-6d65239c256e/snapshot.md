## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] name[11,17] .[17,18] name[18,21] `[21,22] template[22,46] ${[46,48] name[48,53] }[53,54] template[54,65] `[65,66] ;[66,67] const[69,74] name[75,77] =[78,79] name[80,86] .[86,87] name[87,90] `[90,91] template[91,126] ${[126,128] name[128,133] }[133,134] template[134,137] `[137,138] ;[138,139] const[141,146] name[147,149] =[150,151] name[152,158] .[158,159] name[159,162] `[162,163] template[163,190] ${[190,192] name[192,196] }[196,197] template[197,199] `[199,200] ;[200,201] const[203,208] name[209,211] =[212,213] name[214,220] .[220,221] name[221,224] `[224,225] template[225,253] ${[253,255] name[255,258] }[258,259] template[259,262] `[262,263] ;[263,264] const[266,271] name[272,274] =[275,276] name[277,283] .[283,284] name[284,287] `[287,288] template[288,324] ${[324,326] name[326,331] }[331,332] template[332,335] `[335,336] ;[336,337] end=338
```

## parses: tree

```
Program[0,338] sourceType="module"
  body[0]: VariableDeclaration[0,67] kind="const"
    declarations: VariableDeclarator[6,66]
      id: Identifier[6,8] name="c1"
      init: TaggedTemplateExpression[11,66]
        tag: MemberExpression[11,21]
          object: Identifier[11,17] name="styled"
          property: Identifier[18,21] name="div"
        quasi: TemplateLiteral[21,66]
          quasis[0]: TemplateElement[22,46] value={"raw":"\n    border:    1px     ","cooked":"\n    border:    1px     "}
          quasis[1]: TemplateElement[54,65] value={"raw":"      red;\n","cooked":"      red;\n"} tail
          expressions: Identifier[48,53] name="solid"
  body[1]: VariableDeclaration[69,139] kind="const"
    declarations: VariableDeclarator[75,138]
      id: Identifier[75,77] name="c2"
      init: TaggedTemplateExpression[80,138]
        tag: MemberExpression[80,90]
          object: Identifier[80,86] name="styled"
          property: Identifier[87,90] name="div"
        quasi: TemplateLiteral[90,138]
          quasis[0]: TemplateElement[91,126] value={"raw":"\n font-size:      var(--font-size-h","cooked":"\n font-size:      var(--font-size-h"}
          quasis[1]: TemplateElement[134,137] value={"raw":");\n","cooked":");\n"} tail
          expressions: Identifier[128,133] name="level"
  body[2]: VariableDeclaration[141,201] kind="const"
    declarations: VariableDeclarator[147,200]
      id: Identifier[147,149] name="c3"
      init: TaggedTemplateExpression[152,200]
        tag: MemberExpression[152,162]
          object: Identifier[152,158] name="styled"
          property: Identifier[159,162] name="div"
        quasi: TemplateLiteral[162,200]
          quasis[0]: TemplateElement[163,190] value={"raw":"\n    grid-area:       area-","cooked":"\n    grid-area:       area-"}
          quasis[1]: TemplateElement[197,199] value={"raw":";\n","cooked":";\n"} tail
          expressions: Identifier[192,196] name="area"
  body[3]: VariableDeclaration[203,264] kind="const"
    declarations: VariableDeclarator[209,263]
      id: Identifier[209,211] name="c4"
      init: TaggedTemplateExpression[214,263]
        tag: MemberExpression[214,224]
          object: Identifier[214,220] name="styled"
          property: Identifier[221,224] name="div"
        quasi: TemplateLiteral[224,263]
          quasis[0]: TemplateElement[225,253] value={"raw":"\n    grid-area:       var(--","cooked":"\n    grid-area:       var(--"}
          quasis[1]: TemplateElement[259,262] value={"raw":");\n","cooked":");\n"} tail
          expressions: Identifier[255,258] name="one"
  body[4]: VariableDeclaration[266,337] kind="const"
    declarations: VariableDeclarator[272,336]
      id: Identifier[272,274] name="c5"
      init: TaggedTemplateExpression[277,336]
        tag: MemberExpression[277,287]
          object: Identifier[277,283] name="styled"
          property: Identifier[284,287] name="div"
        quasi: TemplateLiteral[287,336]
          quasis[0]: TemplateElement[288,324] value={"raw":"\n font-size:      var(--font-size-h ","cooked":"\n font-size:      var(--font-size-h "}
          quasis[1]: TemplateElement[332,335] value={"raw":");\n","cooked":");\n"} tail
          expressions: Identifier[326,331] name="level"
```

## prints {"mode":"beautify"}: code

```
const c1 = styled.div`
    border:    1px     ${solid}      red;
`;

const c2 = styled.div`
 font-size:      var(--font-size-h${level});
`;

const c3 = styled.div`
    grid-area:       area-${area};
`;

const c4 = styled.div`
    grid-area:       var(--${one});
`;

const c5 = styled.div`
 font-size:      var(--font-size-h ${level});
`;
```

## prints {"mode":"minify"}: code

```
const c1=styled.div`
    border:    1px     ${solid}      red;
`;const c2=styled.div`
 font-size:      var(--font-size-h${level});
`;const c3=styled.div`
    grid-area:       area-${area};
`;const c4=styled.div`
    grid-area:       var(--${one});
`;const c5=styled.div`
 font-size:      var(--font-size-h ${level});
`;
```

## prints {"mode":"copy"}: code

```
const c1 = styled.div`
    border:    1px     ${solid}      red;
`;

const c2 = styled.div`
 font-size:      var(--font-size-h${level});
`;

const c3 = styled.div`
    grid-area:       area-${area};
`;

const c4 = styled.div`
    grid-area:       var(--${one});
`;

const c5 = styled.div`
 font-size:      var(--font-size-h ${level});
`;

```
