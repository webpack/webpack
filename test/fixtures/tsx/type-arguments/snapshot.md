## parses: tree

```
Program[0,261] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,12] name="closed"
      init: JSXElement[15,23]
        openingElement: JSXOpeningElement[15,23] selfClosing
          name: JSXIdentifier[16,17] name="A"
          typeArguments: TSTypeParameterInstantiation[17,20]
            params: TSTypeReference[18,19]
              typeName: Identifier[18,19] name="B"
  body[1]: VariableDeclaration[25,56] kind="const"
    declarations: VariableDeclarator[31,55]
      id: Identifier[31,35] name="open"
      init: JSXElement[38,55]
        openingElement: JSXOpeningElement[38,47]
          name: JSXIdentifier[39,40] name="A"
          typeArguments: TSTypeParameterInstantiation[40,46]
            params: TSTypeReference[41,45]
              typeName: Identifier[41,42] name="B"
              typeArguments: TSTypeParameterInstantiation[42,45]
                params: TSTypeReference[43,44]
                  typeName: Identifier[43,44] name="C"
        children: JSXText[47,51] value="it's" raw="it's"
        closingElement: JSXClosingElement[51,55]
          name: JSXIdentifier[53,54] name="A"
  body[2]: VariableDeclaration[57,117] kind="const"
    declarations: VariableDeclarator[63,116]
      id: Identifier[63,70] name="several"
      init: JSXElement[73,116]
        openingElement: JSXOpeningElement[73,109]
          name: JSXMemberExpression[74,77]
            object: JSXIdentifier[74,75] name="A"
            property: JSXIdentifier[76,77] name="B"
          typeArguments: TSTypeParameterInstantiation[77,95]
            params[0]: TSTypeReference[78,79]
              typeName: Identifier[78,79] name="C"
            params[1]: TSLiteralType[81,84]
              literal: Literal[81,84] value="d" raw="\"d\""
            params[2]: TSTypeLiteral[86,94]
              members: TSPropertySignature[88,92]
                key: Identifier[88,89] name="e"
                typeAnnotation: TSTypeAnnotation[89,92]
                  typeAnnotation: TSTypeReference[91,92]
                    typeName: Identifier[91,92] name="F"
          attributes[0]: JSXAttribute[96,101]
            name: JSXIdentifier[96,97] name="g"
            value: Literal[98,101] value="h" raw="\"h\""
          attributes[1]: JSXSpreadAttribute[102,108]
            argument: Identifier[106,107] name="i"
        children: JSXText[109,110] value="j" raw="j"
        closingElement: JSXClosingElement[110,116]
          name: JSXMemberExpression[112,115]
            object: JSXIdentifier[112,113] name="A"
            property: JSXIdentifier[114,115] name="B"
  body[3]: VariableDeclaration[118,155] kind="const"
    declarations: VariableDeclarator[124,154]
      id: Identifier[124,133] name="functions"
      init: JSXElement[136,154]
        openingElement: JSXOpeningElement[136,154] selfClosing
          name: JSXIdentifier[137,138] name="A"
          typeArguments: TSTypeParameterInstantiation[138,151]
            params: TSFunctionType[139,150]
              params: Identifier[140,144] name="b"
                typeAnnotation: TSTypeAnnotation[141,144]
                  typeAnnotation: TSTypeReference[143,144]
                    typeName: Identifier[143,144] name="C"
              returnType: TSTypeAnnotation[146,150]
                typeAnnotation: TSTypeReference[149,150]
                  typeName: Identifier[149,150] name="D"
  body[4]: VariableDeclaration[156,203] kind="const"
    declarations: VariableDeclarator[162,202]
      id: Identifier[162,171] name="commented"
      init: JSXElement[174,202]
        openingElement: JSXOpeningElement[174,202] selfClosing
          name: JSXIdentifier[175,176] name="A"
          typeArguments: TSTypeParameterInstantiation[176,189]
            params: TSTypeReference[177,178]
              typeName: Identifier[177,178] name="B"
          attributes: JSXAttribute[198,199]
            name: JSXIdentifier[198,199] name="c"
  body[5]: VariableDeclaration[204,226] kind="const"
    declarations: VariableDeclarator[210,225]
      id: Identifier[210,215] name="tight"
      init: JSXElement[218,225]
        openingElement: JSXOpeningElement[218,225] selfClosing
          name: JSXIdentifier[219,220] name="A"
          typeArguments: TSTypeParameterInstantiation[220,223]
            params: TSTypeReference[221,222]
              typeName: Identifier[221,222] name="B"
  body[6]: VariableDeclaration[227,260] kind="const"
    declarations: VariableDeclarator[233,259]
      id: Identifier[233,242] name="attribute"
      init: JSXElement[245,259]
        openingElement: JSXOpeningElement[245,259] selfClosing
          name: JSXIdentifier[246,247] name="a"
          attributes: JSXAttribute[248,257]
            name: JSXIdentifier[248,249] name="b"
            value: JSXElement[250,257]
              openingElement: JSXOpeningElement[250,257] selfClosing
                name: JSXIdentifier[251,252] name="C"
                typeArguments: TSTypeParameterInstantiation[252,255]
                  params: TSTypeReference[253,254]
                    typeName: Identifier[253,254] name="D"
```

## prints {"mode":"beautify"}: code

```
const closed = <A<B> />;
const open = <A<B<C>>>it's</A>;
const several = (
  <A.B<C, "d", { e: F }> g="h" {...i}>
    j
  </A.B>
);
const functions = <A<(b: C) => D> />;
const commented = <A<B> c />;
const tight = <A<B> />;
const attribute = <a b=<C<D> /> />;
```

## prints {"mode":"minify"}: code

```
const closed=<A<B>/>;const open=<A<B<C>>>it's</A>;const several=<A.B<C,"d",{e:F}>g="h"{...i}>j</A.B>;const functions=<A<(b:C)=>D>/>;const commented=<A<B>c/>;const tight=<A<B>/>;const attribute=<a b=<C<D>/>/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const closed = /*#__PURE__*/_jsx(A, {});
const open = /*#__PURE__*/_jsx(A, { children: "it's" });
const several = /*#__PURE__*/_jsx(A.B, { g: "h", ...i, children: "j" });
const functions = /*#__PURE__*/_jsx(A, {});
const commented =
  /*#__PURE__*/_jsx(A, {
    c: true,
  });
const tight = /*#__PURE__*/_jsx(A, {});
const attribute = /*#__PURE__*/_jsx("a", { b: /*#__PURE__*/_jsx(C, {}) });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const closed=/*#__PURE__*/React.createElement(A,null);const open=/*#__PURE__*/React.createElement(A,null,"it's");const several=/*#__PURE__*/React.createElement(A.B,{g:"h",...i},"j");const functions=/*#__PURE__*/React.createElement(A,null);const commented=/*#__PURE__*/React.createElement(A,{c:true});const tight=/*#__PURE__*/React.createElement(A,null);const attribute=/*#__PURE__*/React.createElement("a",{b:/*#__PURE__*/React.createElement(C,null)});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const closed=/*#__PURE__*/_jsxDEV(A,{},void 0,false);const open=/*#__PURE__*/_jsxDEV(A,{children:"it's"},void 0,false);const several=/*#__PURE__*/_jsxDEV(A.B,{g:"h",...i,children:"j"},void 0,false);const functions=/*#__PURE__*/_jsxDEV(A,{},void 0,false);const commented=/*#__PURE__*/_jsxDEV(A,{c:true},void 0,false);const tight=/*#__PURE__*/_jsxDEV(A,{},void 0,false);const attribute=/*#__PURE__*/_jsxDEV("a",{b:/*#__PURE__*/_jsxDEV(C,{},void 0,false)},void 0,false);
```
