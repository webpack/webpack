## tokenizes: tokens

```
comment[0,417|2,415|0,2]/* const[419,424] name[425,429] =[430,431] ([432,433] name[433,435] )[435,436] =>[437,439] ([440,441] )[441,442] =>[443,445] name[446,448] ([448,449] )[449,450] ;[450,451] class[453,458] name[459,463] {[464,465] name[470,481] ([481,482] name[482,487] )[487,488] {[489,490] this[499,503] .[503,504] name[504,509] =[510,511] name[512,517] ;[517,518] }[523,524] }[525,526] class[528,533] name[534,535] extends[536,543] name[544,548] {[549,550] name[555,557] =[558,559] name[560,564] ([564,565] this[565,569] .[569,570] name[570,575] .[575,576] name[576,578] )[578,579] ;[579,580] }[581,582] comment[584,591|586,591|584,586]// const[592,597] name[598,599] =[600,601] new[602,605] name[606,607] ([607,608] {[608,609] name[610,612] :[612,613] ([614,615] )[615,616] =>[617,619] string[620,623|621,622]="A" }[624,625] )[625,626] ;[626,627] const[628,633] name[634,635] =[636,637] new[638,641] name[642,643] ([643,644] {[644,645] name[646,648] :[648,649] ([650,651] )[651,652] =>[653,655] string[656,659|657,658]="B" }[660,661] )[661,662] ;[662,663] const[665,670] name[671,677] =[678,679] name[680,681] .[681,682] name[682,684] ([684,685] )[685,686] ;[686,687] name[689,696] .[696,697] name[697,700] ([700,701] name[701,707] ==/!=/===/!==[708,711] string[712,715|713,714]="A" ?[716,717] string[718,729|719,728]="OK: got A" :[730,731] string[732,755|733,754]="BUG: expected A, got " +/-[756,757] name[758,764] )[764,765] ;[765,766] end=767
```

## parses: tree

```
Program[0,767] sourceType="module"
  body[0]: VariableDeclaration[419,451] kind="const"
    declarations: VariableDeclarator[425,450]
      id: Identifier[425,429] name="wrap"
      init: ArrowFunctionExpression[432,450] expression
        params: Identifier[433,435] name="cb"
        body: ArrowFunctionExpression[440,450] expression
          body: CallExpression[446,450]
            callee: Identifier[446,448] name="cb"
  body[1]: ClassDeclaration[453,526]
    id: Identifier[459,463] name="Base"
    body: ClassBody[464,526]
      body: MethodDefinition[470,524] kind="constructor"
        key: Identifier[470,481] name="constructor"
        value: FunctionExpression[481,524]
          params: Identifier[482,487] name="props"
          body: BlockStatement[489,524]
            body: ExpressionStatement[499,518]
              expression: AssignmentExpression[499,517] operator="="
                left: MemberExpression[499,509]
                  object: ThisExpression[499,503]
                  property: Identifier[504,509] name="props"
                right: Identifier[512,517] name="props"
  body[2]: ClassDeclaration[528,582]
    id: Identifier[534,535] name="C"
    superClass: Identifier[544,548] name="Base"
    body: ClassBody[549,582]
      body: PropertyDefinition[555,580]
        key: Identifier[555,557] name="fn"
        value: CallExpression[560,579]
          callee: Identifier[560,564] name="wrap"
          arguments: MemberExpression[565,578]
            object: MemberExpression[565,575]
              object: ThisExpression[565,569]
              property: Identifier[570,575] name="props"
            property: Identifier[576,578] name="cb"
  body[3]: VariableDeclaration[592,627] kind="const"
    declarations: VariableDeclarator[598,626]
      id: Identifier[598,599] name="a"
      init: NewExpression[602,626]
        callee: Identifier[606,607] name="C"
        arguments: ObjectExpression[608,625]
          properties: Property[610,623] kind="init"
            key: Identifier[610,612] name="cb"
            value: ArrowFunctionExpression[614,623] expression
              body: Literal[620,623] value="A" raw="\"A\""
  body[4]: VariableDeclaration[628,663] kind="const"
    declarations: VariableDeclarator[634,662]
      id: Identifier[634,635] name="b"
      init: NewExpression[638,662]
        callee: Identifier[642,643] name="C"
        arguments: ObjectExpression[644,661]
          properties: Property[646,659] kind="init"
            key: Identifier[646,648] name="cb"
            value: ArrowFunctionExpression[650,659] expression
              body: Literal[656,659] value="B" raw="\"B\""
  body[5]: VariableDeclaration[665,687] kind="const"
    declarations: VariableDeclarator[671,686]
      id: Identifier[671,677] name="result"
      init: CallExpression[680,686]
        callee: MemberExpression[680,684]
          object: Identifier[680,681] name="a"
          property: Identifier[682,684] name="fn"
  body[6]: ExpressionStatement[689,766]
    expression: CallExpression[689,765]
      callee: MemberExpression[689,700]
        object: Identifier[689,696] name="console"
        property: Identifier[697,700] name="log"
      arguments: ConditionalExpression[701,764]
        test: BinaryExpression[701,715] operator="==="
          left: Identifier[701,707] name="result"
          right: Literal[712,715] value="A" raw="\"A\""
        consequent: Literal[718,729] value="OK: got A" raw="\"OK: got A\""
        alternate: BinaryExpression[732,764] operator="+"
          left: Literal[732,755] value="BUG: expected A, got " raw="\"BUG: expected A, got \""
          right: Identifier[758,764] name="result"
```

## prints {"mode":"beautify"}: code

```
const wrap = (cb) => () => cb();

class Base {
  constructor(props) {
    this.props = props;
  }
}

class C extends Base {
  fn=wrap(this.props.cb);
}
const a = new C({ cb: () => "A" });
const b = new C({ cb: () => "B" });

const result = a.fn();

console.log(result === "A" ? "OK: got A" : "BUG: expected A, got " + result);
```

## prints {"mode":"minify"}: code

```
const wrap=cb=>()=>cb();class Base{constructor(props){this.props=props}}class C extends Base{fn=wrap(this.props.cb)}const a=new C({cb:()=>"A"});const b=new C({cb:()=>"B"});const result=a.fn();console.log(result==="A"?"OK: got A":"BUG: expected A, got "+result);
```

## prints {"compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false,"mode":"minify"}: code

```
class Base{constructor(props){this.props=props}}class C extends Base{fn=(cb=>()=>cb())(this.props.cb)}const a=new C({cb:()=>"A"}),result=(new C({cb:()=>"B"}),a.fn());console.log(result==="A"?"OK: got A":"BUG: expected A, got "+result);
```

## prints {"mode":"copy"}: code

```
/**
 * SWC Compress Bug - Playground Reproduction
 * ==========================================
 *
 *
 * Steps:
 * 1. Run the output → logs "BUG: expected A, got B"
 * 2. Disable compress and run again → logs "OK: got A"
 *
 * Bug: When SWC's compress is enabled, a class property that calls
 * a function which returns a closure will have that closure capture
 * values from the LAST instance instead of its own.
 */

const wrap = (cb) => () => cb();

class Base {
    constructor(props) {
        this.props = props;
    }
}

class C extends Base {
    fn = wrap(this.props.cb);
}

// Test
const a = new C({ cb: () => "A" });
const b = new C({ cb: () => "B" });

const result = a.fn();

console.log(result === "A" ? "OK: got A" : "BUG: expected A, got " + result);

```
