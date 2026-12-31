## parses: tree

```
Program[0,207] sourceType="module"
  body[0]: FunctionDeclaration[0,173]
    id: Identifier[9,13] name="load"
    body: BlockStatement[16,173]
      body: ReturnStatement[19,171]
        argument: ClassExpression[26,170]
          body: ClassBody[32,170]
            body[0]: PropertyDefinition[36,103] computed
              key: JSXElement[38,53]
                openingElement: JSXOpeningElement[38,53] selfClosing
                  name: JSXMemberExpression[39,50]
                    object: JSXIdentifier[39,48] name="arguments"
                    property: JSXIdentifier[49,50] name="a"
              value: FunctionExpression[58,102]
                body: BlockStatement[70,102]
                  body: ReturnStatement[75,98]
                    argument: JSXElement[82,97]
                      openingElement: JSXOpeningElement[82,97] selfClosing
                        name: JSXMemberExpression[83,94]
                          object: JSXIdentifier[83,92] name="arguments"
                          property: JSXIdentifier[93,94] name="b"
            body[1]: MethodDefinition[106,167] kind="method"
              key: Identifier[106,107] name="c"
              value: FunctionExpression[107,167]
                params: AssignmentPattern[108,127]
                  left: Identifier[108,109] name="d"
                  right: JSXElement[112,127]
                    openingElement: JSXOpeningElement[112,127] selfClosing
                      name: JSXMemberExpression[113,124]
                        object: JSXIdentifier[113,122] name="arguments"
                        property: JSXIdentifier[123,124] name="e"
                body: BlockStatement[129,167]
                  body: ReturnStatement[134,163]
                    argument: ArrowFunctionExpression[141,162] expression
                      body: JSXElement[147,162]
                        openingElement: JSXOpeningElement[147,162] selfClosing
                          name: JSXMemberExpression[148,159]
                            object: JSXIdentifier[148,157] name="arguments"
                            property: JSXIdentifier[158,159] name="f"
  body[1]: VariableDeclaration[174,206] kind="const"
    declarations: VariableDeclarator[180,205]
      id: Identifier[180,187] name="outside"
      init: JSXElement[190,205]
        openingElement: JSXOpeningElement[190,205] selfClosing
          name: JSXMemberExpression[191,202]
            object: JSXIdentifier[191,200] name="arguments"
            property: JSXIdentifier[201,202] name="g"
```

## prints {"mode":"beautify"}: code

```
function load() {
  return class {
    [<arguments.a />] = function () {
      return <arguments.b />;
    };
    c(d = <arguments.e />) {
      return () => <arguments.f />;
    }
  };
}
const outside = <arguments.g />;
```

## prints {"mode":"minify"}: code

```
function load(){return class{[<arguments.a/>]=function(){return<arguments.b/>};c(d=<arguments.e/>){return()=><arguments.f/>}}}const outside=<arguments.g/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
function load() {
  return class {
    [/*#__PURE__*/_jsx(arguments.a, {})] = function () {
      return /*#__PURE__*/_jsx(arguments.b, {});
    };
    c(d = /*#__PURE__*/_jsx(arguments.e, {})) {
      return () => /*#__PURE__*/_jsx(arguments.f, {});
    }
  };
}
const outside = /*#__PURE__*/_jsx(arguments.g, {});
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
function load(){return class{[/*#__PURE__*/React.createElement(arguments.a,null)]=function(){return/*#__PURE__*/React.createElement(arguments.b,null)};c(d=/*#__PURE__*/React.createElement(arguments.e,null)){return()=>/*#__PURE__*/React.createElement(arguments.f,null)}}}const outside=/*#__PURE__*/React.createElement(arguments.g,null);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";function load(){return class{[/*#__PURE__*/_jsxDEV(arguments.a,{},void 0,false)]=function(){return/*#__PURE__*/_jsxDEV(arguments.b,{},void 0,false)};c(d=/*#__PURE__*/_jsxDEV(arguments.e,{},void 0,false)){return()=>/*#__PURE__*/_jsxDEV(arguments.f,{},void 0,false)}}}const outside=/*#__PURE__*/_jsxDEV(arguments.g,{},void 0,false);
```
