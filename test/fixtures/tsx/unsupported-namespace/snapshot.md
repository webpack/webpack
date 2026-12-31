## parses: tree

```
Program[0,193] sourceType="module"
  body[0]: TSModuleDeclaration[0,173] kind="namespace"
    id: Identifier[10,11] name="A"
    body: TSModuleBlock[12,173]
      body[0]: VariableDeclaration[15,39] kind="const"
        declarations: VariableDeclarator[21,38]
          id: Identifier[21,22] name="b"
          init: JSXElement[25,38]
            openingElement: JSXOpeningElement[25,28]
              name: JSXIdentifier[26,27] name="c"
            children: JSXText[28,34] value="it's )" raw="it's )"
            closingElement: JSXClosingElement[34,38]
              name: JSXIdentifier[36,37] name="c"
      body[1]: ExportNamedDeclaration[41,99] exportKind="value"
        declaration: VariableDeclaration[48,99] kind="let"
          declarations: VariableDeclarator[52,98]
            id: Identifier[52,53] name="d"
            init: ConditionalExpression[56,98]
              test: Identifier[56,57] name="e"
              consequent: JSXElement[60,73]
                openingElement: JSXOpeningElement[60,73] selfClosing
                  name: JSXIdentifier[61,62] name="f"
                  attributes: JSXAttribute[63,70]
                    name: JSXIdentifier[63,64] name="g"
                    value: JSXExpressionContainer[65,70]
                      expression: Literal[66,69] value="}" raw="\"}\""
              alternate: ArrowFunctionExpression[76,98] expression
                typeParameters: TSTypeParameterDeclaration[76,80]
                  params: TSTypeParameter[77,78]
                    name: Identifier[77,78] name="T"
                params: Identifier[81,85] name="h"
                  typeAnnotation: TSTypeAnnotation[82,85]
                    typeAnnotation: TSTypeReference[84,85]
                      typeName: Identifier[84,85] name="T"
                body: JSXElement[90,98]
                  openingElement: JSXOpeningElement[90,93]
                    name: JSXIdentifier[91,92] name="i"
                  children: JSXText[93,94] value=")" raw=")"
                  closingElement: JSXClosingElement[94,98]
                    name: JSXIdentifier[96,97] name="i"
      body[2]: ClassDeclaration[101,142]
        id: Identifier[107,108] name="J"
        body: ClassBody[109,142]
          body[0]: PropertyDefinition[111,129]
            key: Identifier[111,112] name="k"
            value: JSXElement[115,128]
              openingElement: JSXOpeningElement[115,118]
                name: JSXIdentifier[116,117] name="l"
              children: JSXText[118,124] value="it's )" raw="it's )"
              closingElement: JSXClosingElement[124,128]
                name: JSXIdentifier[126,127] name="l"
          body[1]: PropertyDefinition[130,140]
            key: Identifier[130,131] name="m"
            value: BinaryExpression[134,139] operator="<"
              left: Identifier[134,135] name="n"
              right: Identifier[138,139] name="o"
      body[3]: IfStatement[144,171]
        test: BinaryExpression[148,153] operator="<"
          left: Identifier[148,149] name="p"
          right: Identifier[152,153] name="q"
        consequent: ExpressionStatement[155,171]
          expression: CallExpression[155,170]
            callee: Identifier[155,156] name="r"
            arguments: JSXElement[157,169]
              openingElement: JSXOpeningElement[157,160]
                name: JSXIdentifier[158,159] name="s"
              children: JSXExpressionContainer[160,165]
                expression: Identifier[162,163] name="t"
              closingElement: JSXClosingElement[165,169]
                name: JSXIdentifier[167,168] name="s"
  body[1]: VariableDeclaration[174,192] kind="const"
    declarations: VariableDeclarator[180,191]
      id: Identifier[180,181] name="u"
      init: JSXElement[184,191]
        openingElement: JSXOpeningElement[184,191] selfClosing
          name: JSXMemberExpression[185,188]
            object: JSXIdentifier[185,186] name="A"
            property: JSXIdentifier[187,188] name="b"
```

## prints {"mode":"beautify"}: code

```
namespace A {
  const b = <c>it's )</c>;
  export let d = e ? <f g={"}"} /> : <T,>(h: T) => <i>)</i>;
  class J {
    k = <l>it's )</l>;
    m = n < o;
  }
  if (p < q) r(<s>{t}</s>);
}
const u = <A.b />;
```

## prints {"mode":"minify"}: code

```
namespace A{const b=<c>it's )</c>;export let d=e?<f g={"}"}/>:<T,>(h:T)=><i>)</i>;class J{k=<l>it's )</l>;m=n<o}if(p<q)r(<s>{t}</s>)}const u=<A.b/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
namespace A {
  const b = /*#__PURE__*/_jsx("c", { children: "it's )" });
  export let d =
    e ? /*#__PURE__*/_jsx("f", { g: "}" }) : <T,>(h: T) => /*#__PURE__*/_jsx(
      "i",
      { children: ")" }
    );
  class J {
    k = /*#__PURE__*/_jsx("l", { children: "it's )" });
    m = n < o;
  }
  if (p < q) r(/*#__PURE__*/_jsx("s", { children: t }));
}
const u = /*#__PURE__*/_jsx(A.b, {});
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
namespace A{const b=/*#__PURE__*/React.createElement("c",null,"it's )");export let d=e?/*#__PURE__*/React.createElement("f",{g:"}"}):<T,>(h:T)=>/*#__PURE__*/React.createElement("i",null,")");class J{k=/*#__PURE__*/React.createElement("l",null,"it's )");m=n<o}if(p<q)r(/*#__PURE__*/React.createElement("s",null,t))}const u=/*#__PURE__*/React.createElement(A.b,null);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";namespace A{const b=/*#__PURE__*/_jsxDEV("c",{children:"it's )"},void 0,false);export let d=e?/*#__PURE__*/_jsxDEV("f",{g:"}"},void 0,false):<T,>(h:T)=>/*#__PURE__*/_jsxDEV("i",{children:")"},void 0,false);class J{k=/*#__PURE__*/_jsxDEV("l",{children:"it's )"},void 0,false);m=n<o}if(p<q)r(/*#__PURE__*/_jsxDEV("s",{children:t},void 0,false))}const u=/*#__PURE__*/_jsxDEV(A.b,{},void 0,false);
```
