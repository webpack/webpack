## tokenizes: tokens

```
const[0,5] name[6,20] =[21,22] comment[25,119|27,117|25,27]/* ([122,123] name[123,129] .[129,130] name[130,133] )[133,134] `[134,135] template[135,195] ${[195,197] name[197,198] =>[199,201] name[202,203] .[203,204] name[204,211] ==/!=/===/!==[212,215] string[216,226|217,225]="previous" &&[227,229] num[230,231] }[231,232] template[232,239] ${[239,241] name[241,242] =>[243,245] name[246,247] .[247,248] name[248,255] ==/!=/===/!==[256,259] string[260,266|261,265]="next" &&[267,269] num[270,271] }[271,272] template[272,276] `[276,277] end=278
```

## parses: tree

```
Program[0,278] sourceType="module"
  body: VariableDeclaration[0,277] kind="const"
    declarations: VariableDeclarator[6,277]
      id: Identifier[6,20] name="OverlapWrapper"
      init: TaggedTemplateExpression[122,277]
        tag: MemberExpression[123,133]
          object: Identifier[123,129] name="styled"
          property: Identifier[130,133] name="div"
        quasi: TemplateLiteral[134,277]
          quasis[0]: TemplateElement[135,195] value={"raw":"\nposition:relative;\n    > {\n  position: absolute;\n  bottom: ","cooked":"\nposition:relative;\n    > {\n  position: absolute;\n  bottom: "}
          quasis[1]: TemplateElement[232,239] value={"raw":";\ntop: ","cooked":";\ntop: "}
          quasis[2]: TemplateElement[272,276] value={"raw":";\n}\n","cooked":";\n}\n"} tail
          expressions[0]: ArrowFunctionExpression[197,231] expression
            params: Identifier[197,198] name="p"
            body: LogicalExpression[202,231] operator="&&"
              left: BinaryExpression[202,226] operator="==="
                left: MemberExpression[202,211]
                  object: Identifier[202,203] name="p"
                  property: Identifier[204,211] name="overlap"
                right: Literal[216,226] value="previous" raw="'previous'"
              right: Literal[230,231] value=0 raw="0"
          expressions[1]: ArrowFunctionExpression[241,271] expression
            params: Identifier[241,242] name="p"
            body: LogicalExpression[246,271] operator="&&"
              left: BinaryExpression[246,266] operator="==="
                left: MemberExpression[246,255]
                  object: Identifier[246,247] name="p"
                  property: Identifier[248,255] name="overlap"
                right: Literal[260,266] value="next" raw="'next'"
              right: Literal[270,271] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
const OverlapWrapper = styled.div`
position:relative;
    > {
  position: absolute;
  bottom: ${(p) => p.overlap === "previous" && 0};
top: ${(p) => p.overlap === "next" && 0};
}
`;
```

## prints {"mode":"minify"}: code

```
const OverlapWrapper=styled.div`
position:relative;
    > {
  position: absolute;
  bottom: ${p=>p.overlap==="previous"&&0};
top: ${p=>p.overlap==="next"&&0};
}
`;
```

## prints {"mode":"copy"}: code

```
const OverlapWrapper =
  /** @type {import('styled-components').ThemedStyledFunction<'div',null,{overlap: boolean}>} */
  (styled.div)`
position:relative;
    > {
  position: absolute;
  bottom: ${p => p.overlap === 'previous' && 0};
top: ${p => p.overlap === 'next' && 0};
}
`

```
