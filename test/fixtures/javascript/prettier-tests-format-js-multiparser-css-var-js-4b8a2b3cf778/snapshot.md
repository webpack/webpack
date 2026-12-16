## tokenizes: tokens

```
const[0,5] name[6,15] =[16,17] name[18,24] .[24,25] name[25,28] `[28,29] template[29,50] ${[50,52] name[52,55] }[55,56] template[56,95] ${[95,97] name[97,100] }[100,101] template[101,114] `[114,115] ;[115,116] const[118,123] name[124,142] =[143,144] name[145,151] ([151,152] name[152,156] )[156,157] `[157,158] template[158,205] ${[205,207] name[207,212] =>[213,215] name[216,221] .[221,222] name[222,227] }[227,228] template[228,246] `[246,247] ;[247,248] const[250,255] name[256,258] =[259,260] name[262,265] `[265,266] template[266,294] ${[294,296] name[296,301] .[301,302] name[302,309] }[309,310] template[310,313] `[313,314] ;[314,315] const[317,322] name[323,325] =[326,327] name[328,331] `[331,332] template[332,380] ${[380,382] name[382,387] .[387,388] name[388,395] }[395,396] template[396,467] ${[467,469] name[469,474] .[474,475] name[475,482] }[482,483] template[483,507] `[507,508] export[510,516] const[517,522] name[523,538] =[539,540] name[541,547] .[547,548] name[548,551] `[551,552] template[552,572] ${[572,574] name[574,579] =>[580,582] name[583,588] .[588,589] name[589,597] }[597,598] template[598,600] `[600,601] end=602
```

## parses: tree

```
Program[0,602] sourceType="module"
  body[0]: VariableDeclaration[0,116] kind="const"
    declarations: VariableDeclarator[6,115]
      id: Identifier[6,15] name="Something"
      init: TaggedTemplateExpression[18,115]
        tag: MemberExpression[18,28]
          object: Identifier[18,24] name="styled"
          property: Identifier[25,28] name="div"
        quasi: TemplateLiteral[28,115]
          quasis[0]: TemplateElement[29,50] value={"raw":"\n  background: var(--","cooked":"\n  background: var(--"}
          quasis[1]: TemplateElement[56,95] value={"raw":"); /* ... */\n  border: 1px solid var(--","cooked":"); /* ... */\n  border: 1px solid var(--"}
          quasis[2]: TemplateElement[101,114] value={"raw":"); /* ... */\n","cooked":"); /* ... */\n"} tail
          expressions[0]: Identifier[52,55] name="one"
          expressions[1]: Identifier[97,100] name="two"
  body[1]: VariableDeclaration[118,248] kind="const"
    declarations: VariableDeclarator[124,247]
      id: Identifier[124,142] name="StyledPurchaseCard"
      init: TaggedTemplateExpression[145,247]
        tag: CallExpression[145,157]
          callee: Identifier[145,151] name="styled"
          arguments: Identifier[152,156] name="Card"
        quasi: TemplateLiteral[157,247]
          quasis[0]: TemplateElement[158,205] value={"raw":"\n  min-width: 200px;\n  background-color: var(--","cooked":"\n  min-width: 200px;\n  background-color: var(--"}
          quasis[1]: TemplateElement[228,246] value={"raw":");\n  color: #fff;\n","cooked":");\n  color: #fff;\n"} tail
          expressions: ArrowFunctionExpression[207,227] expression
            params: Identifier[207,212] name="props"
            body: MemberExpression[216,227]
              object: Identifier[216,221] name="props"
              property: Identifier[222,227] name="color"
  body[2]: VariableDeclaration[250,315] kind="const"
    declarations: VariableDeclarator[256,314]
      id: Identifier[256,258] name="v1"
      init: TaggedTemplateExpression[262,314]
        tag: Identifier[262,265] name="css"
        quasi: TemplateLiteral[265,314]
          quasis[0]: TemplateElement[266,294] value={"raw":"\nprop: var(--global--color--","cooked":"\nprop: var(--global--color--"}
          quasis[1]: TemplateElement[310,313] value={"raw":");\n","cooked":");\n"} tail
          expressions: MemberExpression[296,309]
            object: Identifier[296,301] name="props"
            property: Identifier[302,309] name="variant"
  body[3]: VariableDeclaration[317,508] kind="const"
    declarations: VariableDeclarator[323,508]
      id: Identifier[323,325] name="v2"
      init: TaggedTemplateExpression[328,508]
        tag: Identifier[328,331] name="css"
        quasi: TemplateLiteral[331,508]
          quasis[0]: TemplateElement[332,380] value={"raw":"\n        background-color: var(--global--color--","cooked":"\n        background-color: var(--global--color--"}
          quasis[1]: TemplateElement[396,467] value={"raw":");\n\n        &:hover {\n          background-color: var(--global--color--","cooked":");\n\n        &:hover {\n          background-color: var(--global--color--"}
          quasis[2]: TemplateElement[483,507] value={"raw":"__one);\n        }\n      ","cooked":"__one);\n        }\n      "} tail
          expressions[0]: MemberExpression[382,395]
            object: Identifier[382,387] name="props"
            property: Identifier[388,395] name="variant"
          expressions[1]: MemberExpression[469,482]
            object: Identifier[469,474] name="props"
            property: Identifier[475,482] name="variant"
  body[4]: ExportNamedDeclaration[510,601]
    declaration: VariableDeclaration[517,601] kind="const"
      declarations: VariableDeclarator[523,601]
        id: Identifier[523,538] name="StyledComponent"
        init: TaggedTemplateExpression[541,601]
          tag: MemberExpression[541,551]
            object: Identifier[541,547] name="styled"
            property: Identifier[548,551] name="div"
          quasi: TemplateLiteral[551,601]
            quasis[0]: TemplateElement[552,572] value={"raw":"\n  grid-area:  area-","cooked":"\n  grid-area:  area-"}
            quasis[1]: TemplateElement[598,600] value={"raw":";\n","cooked":";\n"} tail
            expressions: ArrowFunctionExpression[574,597] expression
              params: Identifier[574,579] name="props"
              body: MemberExpression[583,597]
                object: Identifier[583,588] name="props"
                property: Identifier[589,597] name="propName"
```

## prints {"mode":"beautify"}: code

```
const Something = styled.div`
  background: var(--${one}); /* ... */
  border: 1px solid var(--${two}); /* ... */
`;

const StyledPurchaseCard = styled(Card)`
  min-width: 200px;
  background-color: var(--${(props) => props.color});
  color: #fff;
`;

const v1 = css`
prop: var(--global--color--${props.variant});
`;

const v2 = css`
        background-color: var(--global--color--${props.variant});

        &:hover {
          background-color: var(--global--color--${props.variant}__one);
        }
      `;

export const StyledComponent = styled.div`
  grid-area:  area-${(props) => props.propName};
`;
```

## prints {"mode":"minify"}: code

```
const Something=styled.div`
  background: var(--${one}); /* ... */
  border: 1px solid var(--${two}); /* ... */
`;const StyledPurchaseCard=styled(Card)`
  min-width: 200px;
  background-color: var(--${props=>props.color});
  color: #fff;
`;const v1=css`
prop: var(--global--color--${props.variant});
`;const v2=css`
        background-color: var(--global--color--${props.variant});

        &:hover {
          background-color: var(--global--color--${props.variant}__one);
        }
      `;export const StyledComponent=styled.div`
  grid-area:  area-${props=>props.propName};
`;
```

## prints {"mode":"copy"}: code

```
const Something = styled.div`
  background: var(--${one}); /* ... */
  border: 1px solid var(--${two}); /* ... */
`;

const StyledPurchaseCard = styled(Card)`
  min-width: 200px;
  background-color: var(--${props => props.color});
  color: #fff;
`;

const v1 =  css`
prop: var(--global--color--${props.variant});
`;

const v2 = css`
        background-color: var(--global--color--${props.variant});

        &:hover {
          background-color: var(--global--color--${props.variant}__one);
        }
      `

export const StyledComponent = styled.div`
  grid-area:  area-${props => props.propName};
`

```
