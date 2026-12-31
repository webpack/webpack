## parses: tree

```
Program[0,296] sourceType="module"
  body[0]: VariableDeclaration[0,50] kind="const"
    declarations: VariableDeclarator[6,49]
      id: Identifier[6,7] name="a"
      init: TSAsExpression[10,49]
        expression: JSXElement[10,44]
          openingElement: JSXOpeningElement[10,13]
            name: JSXIdentifier[11,12] name="b"
          children[0]: JSXExpressionContainer[13,21]
            expression: TSAsExpression[14,20]
              expression: Identifier[14,15] name="c"
              typeAnnotation: TSTypeReference[19,20]
                typeName: Identifier[19,20] name="d"
          children[1]: JSXExpressionContainer[21,25]
            expression: TSNonNullExpression[22,24]
              expression: Identifier[22,23] name="e"
          children[2]: JSXExpressionContainer[25,40]
            expression: TSSatisfiesExpression[26,39]
              expression: Identifier[26,27] name="f"
              typeAnnotation: TSTypeReference[38,39]
                typeName: Identifier[38,39] name="g"
          closingElement: JSXClosingElement[40,44]
            name: JSXIdentifier[42,43] name="b"
        typeAnnotation: TSTypeReference[48,49]
          typeName: Identifier[48,49] name="h"
  body[1]: VariableDeclaration[51,94] kind="const"
    declarations: VariableDeclarator[57,93]
      id: Identifier[57,64] name="b"
        typeAnnotation: TSTypeAnnotation[58,64]
          typeAnnotation: TSTypeReference[60,64]
            typeName: Identifier[60,61] name="C"
            typeArguments: TSTypeParameterInstantiation[61,64]
              params: TSTypeReference[62,63]
                typeName: Identifier[62,63] name="D"
      init: JSXElement[67,93]
        openingElement: JSXOpeningElement[67,93] selfClosing
          name: JSXIdentifier[68,69] name="e"
          attributes: JSXAttribute[70,90]
            name: JSXIdentifier[70,71] name="f"
            value: JSXExpressionContainer[72,90]
              expression: ArrowFunctionExpression[73,89] expression
                params: Identifier[74,78] name="g"
                  typeAnnotation: TSTypeAnnotation[75,78]
                    typeAnnotation: TSTypeReference[77,78]
                      typeName: Identifier[77,78] name="h"
                body: TSAsExpression[83,89]
                  expression: Identifier[83,84] name="g"
                  typeAnnotation: TSTypeReference[88,89]
                    typeName: Identifier[88,89] name="i"
  body[2]: VariableDeclaration[95,117] kind="const"
    declarations: VariableDeclarator[101,116]
      id: Identifier[101,102] name="c"
      init: CallExpression[105,116]
        callee: Identifier[105,106] name="d"
        typeArguments: TSTypeParameterInstantiation[106,109]
          params: TSTypeReference[107,108]
            typeName: Identifier[107,108] name="e"
        arguments: JSXElement[110,115]
          openingElement: JSXOpeningElement[110,115] selfClosing
            name: JSXIdentifier[111,112] name="f"
  body[3]: VariableDeclaration[118,155] kind="const"
    declarations: VariableDeclarator[124,154]
      id: Identifier[124,125] name="d"
      init: TSSatisfiesExpression[128,154]
        expression: TSAsExpression[129,141]
          expression: JSXElement[129,134]
            openingElement: JSXOpeningElement[129,134] selfClosing
              name: JSXIdentifier[130,131] name="e"
          typeAnnotation: TSAnyKeyword[138,141]
        typeAnnotation: TSTypeReference[153,154]
          typeName: Identifier[153,154] name="f"
  body[4]: TSTypeAliasDeclaration[156,183]
    id: Identifier[161,162] name="G"
    typeParameters: TSTypeParameterDeclaration[162,165]
      params: TSTypeParameter[163,164]
        name: Identifier[163,164] name="T"
    typeAnnotation: TSFunctionType[168,182]
      typeParameters: TSTypeParameterDeclaration[168,171]
        params: TSTypeParameter[169,170]
          name: Identifier[169,170] name="U"
      params: Identifier[172,176] name="a"
        typeAnnotation: TSTypeAnnotation[173,176]
          typeAnnotation: TSTypeReference[175,176]
            typeName: Identifier[175,176] name="U"
      returnType: TSTypeAnnotation[178,182]
        typeAnnotation: TSTypeReference[181,182]
          typeName: Identifier[181,182] name="T"
  body[5]: VariableDeclaration[184,214] kind="let"
    declarations: VariableDeclarator[188,213]
      id: Identifier[188,205] name="e"
        typeAnnotation: TSTypeAnnotation[189,205]
          typeAnnotation: TSFunctionType[191,205]
            typeParameters: TSTypeParameterDeclaration[191,194]
              params: TSTypeParameter[192,193]
                name: Identifier[192,193] name="T"
            params: Identifier[195,199] name="a"
              typeAnnotation: TSTypeAnnotation[196,199]
                typeAnnotation: TSTypeReference[198,199]
                  typeName: Identifier[198,199] name="T"
            returnType: TSTypeAnnotation[201,205]
              typeAnnotation: TSTypeReference[204,205]
                typeName: Identifier[204,205] name="T"
      init: JSXElement[208,213]
        openingElement: JSXOpeningElement[208,213] selfClosing
          name: JSXIdentifier[209,210] name="f"
  body[6]: TSInterfaceDeclaration[215,244]
    id: Identifier[225,226] name="I"
    body: TSInterfaceBody[227,244]
      body: TSPropertySignature[229,242]
        key: Identifier[229,230] name="a"
        typeAnnotation: TSTypeAnnotation[230,242]
          typeAnnotation: TSFunctionType[232,242]
            typeParameters: TSTypeParameterDeclaration[232,235]
              params: TSTypeParameter[233,234]
                name: Identifier[233,234] name="T"
            returnType: TSTypeAnnotation[238,242]
              typeAnnotation: TSTypeReference[241,242]
                typeName: Identifier[241,242] name="T"
  body[7]: ExportDefaultDeclaration[245,295] exportKind="value"
    declaration: ArrowFunctionExpression[260,294] expression
      typeParameters: TSTypeParameterDeclaration[260,264]
        params: TSTypeParameter[261,262]
          name: Identifier[261,262] name="T"
      params: Identifier[265,273] name="props"
        typeAnnotation: TSTypeAnnotation[270,273]
          typeAnnotation: TSTypeReference[272,273]
            typeName: Identifier[272,273] name="T"
      body: JSXElement[278,294]
        openingElement: JSXOpeningElement[278,294] selfClosing
          name: JSXIdentifier[279,280] name="a"
          attributes: JSXSpreadAttribute[281,291]
            argument: Identifier[285,290] name="props"
```

## prints {"mode":"beautify"}: code

```
const a =
  (
    <b>
      {c as d}
      {e!}
      {f satisfies g}
    </b>
  ) as h;
const b: C<D> = <e f={(g: h) => g as i} />;
const c = d<e>(<f />);
const d = <e /> as any satisfies f;
type G<T> = <U>(a: U) => T;
let e: <T>(a: T) => T = <f />;
interface I {
  a: <T>() => T;
}
export default <T,>(props: T) => <a {...props} />;
```

## prints {"mode":"minify"}: code

```
const a=<b>{c as d}{e!}{f satisfies g}</b>as h;const b:C<D>=<e f={(g:h)=>g as i}/>;const c=d<e>(<f/>);const d=<e/>as any satisfies f;type G<T>=<U>(a:U)=>T;let e:<T>(a:T)=>T=<f/>;interface I{a:<T>()=>T}export default<T,>(props:T)=><a{...props}/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
const a =
  /*#__PURE__*/_jsxs("b", { children: [c as d, e!, f satisfies g] }) as h;
const b: C<D> = /*#__PURE__*/_jsx("e", { f: (g: h) => g as i });
const c = d<e>(/*#__PURE__*/_jsx("f", {}));
const d = /*#__PURE__*/_jsx("e", {}) as any satisfies f;
type G<T> = <U>(a: U) => T;
let e: <T>(a: T) => T = /*#__PURE__*/_jsx("f", {});
interface I {
  a: <T>() => T;
}
export default <T,>(props: T) => /*#__PURE__*/_jsx("a", { ...props });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const a=/*#__PURE__*/React.createElement("b",null,c as d,e!,f satisfies g)as h;const b:C<D>=/*#__PURE__*/React.createElement("e",{f:(g:h)=>g as i});const c=d<e>(/*#__PURE__*/React.createElement("f",null));const d=/*#__PURE__*/React.createElement("e",null)as any satisfies f;type G<T>=<U>(a:U)=>T;let e:<T>(a:T)=>T=/*#__PURE__*/React.createElement("f",null);interface I{a:<T>()=>T}export default<T,>(props:T)=>/*#__PURE__*/React.createElement("a",props);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const a=/*#__PURE__*/_jsxDEV("b",{children:[c as d,e!,f satisfies g]},void 0,true)as h;const b:C<D>=/*#__PURE__*/_jsxDEV("e",{f:(g:h)=>g as i},void 0,false);const c=d<e>(/*#__PURE__*/_jsxDEV("f",{},void 0,false));const d=/*#__PURE__*/_jsxDEV("e",{},void 0,false)as any satisfies f;type G<T>=<U>(a:U)=>T;let e:<T>(a:T)=>T=/*#__PURE__*/_jsxDEV("f",{},void 0,false);interface I{a:<T>()=>T}export default<T,>(props:T)=>/*#__PURE__*/_jsxDEV("a",{...props},void 0,false);
```
