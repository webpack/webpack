## tokenizes: tokens

```
const[0,5] name[6,14] =[15,16] name[17,23] .[23,24] name[24,27] `[27,28] template[28,64] ${[64,66] ([66,67] name[67,72] )[72,73] =>[74,76] ([77,78] name[78,83] .[83,84] name[84,90] ?[91,92] num[93,96] :[97,98] num[99,102] )[102,103] }[103,104] template[104,121] ${[121,123] name[123,132] .[132,133] name[133,137] .[137,138] name[138,149] .[149,150] name[150,160] }[160,161] template[161,181] ${[181,183] ([183,184] name[184,189] )[189,190] =>[191,193] ([194,195] name[195,200] .[200,201] name[201,206] ?[207,208] string[209,217|210,216]="0.04em" :[218,219] num[220,221] )[221,222] }[222,223] template[223,234] ${[234,236] ([236,237] name[237,242] )[242,243] =>[244,246] name[247,252] .[252,253] name[253,262] }[262,263] template[263,267] ${[267,269] ([269,270] name[270,275] )[275,276] =>[277,279] name[284,289] .[289,290] name[290,296] ?[303,304] `[305,306] template[306,435] `[435,436] :[443,444] string[445,447|446,446]="" }[447,448] template[448,470] ${[470,472] ([472,473] name[473,478] )[478,479] =>[480,482] ([483,484] name[484,489] .[489,490] name[490,502] ?[503,504] string[505,508|506,507]="0" :[509,510] name[511,520] .[520,521] name[521,527] .[527,528] name[528,538] .[538,539] name[539,545] )[545,546] }[546,547] template[547,577] `[577,578] ;[578,579] end=580
```

## parses: tree

```
Program[0,580] sourceType="module"
  body: VariableDeclaration[0,579] kind="const"
    declarations: VariableDeclarator[6,578]
      id: Identifier[6,14] name="StyledH1"
      init: TaggedTemplateExpression[17,578]
        tag: MemberExpression[17,27]
          object: Identifier[17,23] name="styled"
          property: Identifier[24,27] name="div"
        quasi: TemplateLiteral[27,578]
          quasis[0]: TemplateElement[28,64] value={"raw":"\n  font-size: 2.5em;\n  font-weight: ","cooked":"\n  font-size: 2.5em;\n  font-weight: "}
          quasis[1]: TemplateElement[104,121] value={"raw":";\n  font-family: ","cooked":";\n  font-family: "}
          quasis[2]: TemplateElement[161,181] value={"raw":";\n  letter-spacing: ","cooked":";\n  letter-spacing: "}
          quasis[3]: TemplateElement[223,234] value={"raw":";\n  color: ","cooked":";\n  color: "}
          quasis[4]: TemplateElement[263,267] value={"raw":";\n  ","cooked":";\n  "}
          quasis[5]: TemplateElement[448,470] value={"raw":"\n  @media (max-width: ","cooked":"\n  @media (max-width: "}
          quasis[6]: TemplateElement[547,577] value={"raw":"px) {\n    font-size: 2em;\n  }\n","cooked":"px) {\n    font-size: 2em;\n  }\n"} tail
          expressions[0]: ArrowFunctionExpression[66,103] expression
            params: Identifier[67,72] name="props"
            body: ConditionalExpression[78,102]
              test: MemberExpression[78,90]
                object: Identifier[78,83] name="props"
                property: Identifier[84,90] name="strong"
              consequent: Literal[93,96] value=500 raw="500"
              alternate: Literal[99,102] value=100 raw="100"
          expressions[1]: MemberExpression[123,160]
            object: MemberExpression[123,149]
              object: MemberExpression[123,137]
                object: Identifier[123,132] name="constants"
                property: Identifier[133,137] name="text"
              property: Identifier[138,149] name="displayFont"
            property: Identifier[150,160] name="fontFamily"
          expressions[2]: ArrowFunctionExpression[183,222] expression
            params: Identifier[184,189] name="props"
            body: ConditionalExpression[195,221]
              test: MemberExpression[195,206]
                object: Identifier[195,200] name="props"
                property: Identifier[201,206] name="light"
              consequent: Literal[209,217] value="0.04em" raw="'0.04em'"
              alternate: Literal[220,221] value=0 raw="0"
          expressions[3]: ArrowFunctionExpression[236,262] expression
            params: Identifier[237,242] name="props"
            body: MemberExpression[247,262]
              object: Identifier[247,252] name="props"
              property: Identifier[253,262] name="textColor"
          expressions[4]: ArrowFunctionExpression[269,447] expression
            params: Identifier[270,275] name="props"
            body: ConditionalExpression[284,447]
              test: MemberExpression[284,296]
                object: Identifier[284,289] name="props"
                property: Identifier[290,296] name="center"
              consequent: TemplateLiteral[305,436]
                quasis: TemplateElement[306,435] value={"raw":" display: flex;\n                align-items: center;\n                justify-content: center;\n                text-align: center;","cooked":" display: flex;\n                align-items: center;\n                justify-content: center;\n                text-align: center;"} tail
              alternate: Literal[445,447] raw="''"
          expressions[5]: ArrowFunctionExpression[472,546] expression
            params: Identifier[473,478] name="props"
            body: ConditionalExpression[484,545]
              test: MemberExpression[484,502]
                object: Identifier[484,489] name="props"
                property: Identifier[490,502] name="noBreakPoint"
              consequent: Literal[505,508] value="0" raw="'0'"
              alternate: MemberExpression[511,545]
                object: MemberExpression[511,538]
                  object: MemberExpression[511,527]
                    object: Identifier[511,520] name="constants"
                    property: Identifier[521,527] name="layout"
                  property: Identifier[528,538] name="breakpoint"
                property: Identifier[539,545] name="break1"
```

## prints {"mode":"beautify"}: code

```
const StyledH1 = styled.div`
  font-size: 2.5em;
  font-weight: ${(props) => props.strong ? 500 : 100};
  font-family: ${constants.text.displayFont.fontFamily};
  letter-spacing: ${(props) => props.light ? "0.04em" : 0};
  color: ${(props) => props.textColor};
  ${(props) => props.center ? ` display: flex;
                align-items: center;
                justify-content: center;
                text-align: center;` : ""}
  @media (max-width: ${(props) => props.noBreakPoint ? "0" : constants.layout.breakpoint.break1}px) {
    font-size: 2em;
  }
`;
```

## prints {"mode":"minify"}: code

```
const StyledH1=styled.div`
  font-size: 2.5em;
  font-weight: ${props=>props.strong?500:100};
  font-family: ${constants.text.displayFont.fontFamily};
  letter-spacing: ${props=>props.light?"0.04em":0};
  color: ${props=>props.textColor};
  ${props=>props.center?` display: flex;\n                align-items: center;\n                justify-content: center;\n                text-align: center;`:""}
  @media (max-width: ${props=>props.noBreakPoint?"0":constants.layout.breakpoint.break1}px) {
    font-size: 2em;
  }
`;
```

## prints {"mode":"copy"}: code

```
const StyledH1 = styled.div`
  font-size: 2.5em;
  font-weight: ${(props) => (props.strong ? 500 : 100)};
  font-family: ${constants.text.displayFont.fontFamily};
  letter-spacing: ${(props) => (props.light ? '0.04em' : 0)};
  color: ${(props) => props.textColor};
  ${(props) =>
    props.center
      ? ` display: flex;
                align-items: center;
                justify-content: center;
                text-align: center;`
      : ''}
  @media (max-width: ${(props) => (props.noBreakPoint ? '0' : constants.layout.breakpoint.break1)}px) {
    font-size: 2em;
  }
`;

```
