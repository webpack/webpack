## parses: tree

```
Program[0,319] sourceType="module"
  body[0]: FunctionDeclaration[0,56] generator
    id: Identifier[10,19] name="generator"
    body: BlockStatement[22,56]
      body[0]: ExpressionStatement[25,37]
        expression: YieldExpression[25,36]
          argument: JSXElement[31,36]
            openingElement: JSXOpeningElement[31,36] selfClosing
              name: JSXIdentifier[32,33] name="a"
      body[1]: ExpressionStatement[39,54]
        expression: YieldExpression[39,53]
          argument: JSXElement[45,53]
            openingElement: JSXOpeningElement[45,48]
              name: JSXIdentifier[46,47] name="b"
            children: JSXText[48,49] value="c" raw="c"
            closingElement: JSXClosingElement[49,53]
              name: JSXIdentifier[51,52] name="b"
  body[1]: VariableDeclaration[57,100] kind="const"
    declarations: VariableDeclarator[63,99]
      id: Identifier[63,68] name="arrow"
      init: ArrowFunctionExpression[71,99] expression async
        body: JSXElement[83,99]
          openingElement: JSXOpeningElement[83,86]
            name: JSXIdentifier[84,85] name="a"
          children: JSXExpressionContainer[86,95]
            expression: AwaitExpression[87,94]
              argument: Identifier[93,94] name="b"
          closingElement: JSXClosingElement[95,99]
            name: JSXIdentifier[97,98] name="a"
  body[2]: ClassDeclaration[101,296]
    id: Identifier[107,116] name="Component"
    superClass: Identifier[125,129] name="Base"
    body: ClassBody[130,296]
      body[0]: PropertyDefinition[133,153]
        key: Identifier[133,138] name="field"
        value: JSXElement[141,152]
          openingElement: JSXOpeningElement[141,144]
            name: JSXIdentifier[142,143] name="a"
          children: JSXText[144,148] value="it's" raw="it's"
          closingElement: JSXClosingElement[148,152]
            name: JSXIdentifier[150,151] name="a"
      body[1]: StaticBlock[155,172]
        body: ExpressionStatement[164,170]
          expression: JSXElement[164,169]
            openingElement: JSXOpeningElement[164,169] selfClosing
              name: JSXIdentifier[165,166] name="b"
      body[2]: MethodDefinition[174,294] kind="method"
        key: Identifier[174,180] name="render"
        value: FunctionExpression[180,294]
          body: BlockStatement[183,294]
            body[0]: IfStatement[187,227]
              test: MemberExpression[191,201]
                object: ThisExpression[191,195]
                property: Identifier[196,201] name="props"
              consequent: ReturnStatement[203,227]
                argument: JSXElement[210,226]
                  openingElement: JSXOpeningElement[210,226] selfClosing
                    name: JSXMemberExpression[211,223]
                      object: JSXMemberExpression[211,221]
                        object: JSXIdentifier[211,215] name="this"
                        property: JSXIdentifier[216,221] name="props"
                      property: JSXIdentifier[222,223] name="a"
            body[1]: ForOfStatement[230,259]
              left: VariableDeclaration[235,242] kind="const"
                declarations: VariableDeclarator[241,242]
                  id: Identifier[241,242] name="a"
              right: JSXElement[246,251]
                openingElement: JSXOpeningElement[246,251] selfClosing
                  name: JSXIdentifier[247,248] name="b"
              body: ExpressionStatement[253,259]
                expression: JSXElement[253,258]
                  openingElement: JSXOpeningElement[253,258] selfClosing
                    name: JSXIdentifier[254,255] name="c"
            body[2]: ReturnStatement[262,291]
              argument: JSXFragment[269,290]
                openingFragment: JSXOpeningFragment[269,271]
                children: JSXExpressionContainer[271,287]
                  expression: CallExpression[272,286]
                    callee: MemberExpression[272,284]
                      object: Super[272,277]
                      property: Identifier[278,284] name="render"
                closingFragment: JSXClosingFragment[287,290]
  body[3]: ExportDefaultDeclaration[297,318]
    declaration: JSXElement[312,317]
      openingElement: JSXOpeningElement[312,317] selfClosing
        name: JSXIdentifier[313,314] name="a"
```

## prints {"mode":"beautify"}: code

```
function* generator() {
  yield <a />;
  yield <b>c</b>;
}
const arrow = async () => <a>{await b}</a>;
class Component extends Base {
  field = <a>it's</a>;
  static {
    <b />;
  }
  render() {
    if (this.props) return <this.props.a />;
    for (const a of <b />) <c />;
    return <>{super.render()}</>;
  }
}
export default <a />;
```

## prints {"mode":"minify"}: code

```
function*generator(){yield<a/>;yield<b>c</b>}const arrow=async()=><a>{await b}</a>;class Component extends Base{field=<a>it's</a>;static{<b/>}render(){if(this.props)return<this.props.a/>;for(const a of<b/>)<c/>;return<>{super.render()}</>}}export default<a/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
function* generator() {
  yield /*#__PURE__*/_jsx("a", {});
  yield /*#__PURE__*/_jsx("b", { children: "c" });
}
const arrow = async () => /*#__PURE__*/_jsx("a", { children: await b });
class Component extends Base {
  field = /*#__PURE__*/_jsx("a", { children: "it's" });
  static {
    /*#__PURE__*/_jsx("b", {});
  }
  render() {
    if (this.props) return /*#__PURE__*/_jsx(this.props.a, {});
    for (const a of /*#__PURE__*/_jsx("b", {})) /*#__PURE__*/_jsx("c", {});
    return /*#__PURE__*/_jsx(_Fragment, { children: super.render() });
  }
}
export default /*#__PURE__*/_jsx("a", {});
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
function*generator(){yield/*#__PURE__*/React.createElement("a",null);yield/*#__PURE__*/React.createElement("b",null,"c")}const arrow=async()=>/*#__PURE__*/React.createElement("a",null,await b);class Component extends Base{field=/*#__PURE__*/React.createElement("a",null,"it's");static{/*#__PURE__*/React.createElement("b",null)}render(){if(this.props)return/*#__PURE__*/React.createElement(this.props.a,null);for(const a of/*#__PURE__*/React.createElement("b",null))/*#__PURE__*/React.createElement("c",null);return/*#__PURE__*/React.createElement(React.Fragment,null,super.render())}}export default/*#__PURE__*/React.createElement("a",null);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV,Fragment as _Fragment}from"react/jsx-dev-runtime";function*generator(){yield/*#__PURE__*/_jsxDEV("a",{},void 0,false);yield/*#__PURE__*/_jsxDEV("b",{children:"c"},void 0,false)}const arrow=async()=>/*#__PURE__*/_jsxDEV("a",{children:await b},void 0,false);class Component extends Base{field=/*#__PURE__*/_jsxDEV("a",{children:"it's"},void 0,false);static{/*#__PURE__*/_jsxDEV("b",{},void 0,false)}render(){if(this.props)return/*#__PURE__*/_jsxDEV(this.props.a,{},void 0,false);for(const a of/*#__PURE__*/_jsxDEV("b",{},void 0,false))/*#__PURE__*/_jsxDEV("c",{},void 0,false);return/*#__PURE__*/_jsxDEV(_Fragment,{children:super.render()},void 0,false)}}export default/*#__PURE__*/_jsxDEV("a",{},void 0,false);
```
