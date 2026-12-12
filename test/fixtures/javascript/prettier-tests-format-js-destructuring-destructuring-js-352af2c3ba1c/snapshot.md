## tokenizes: tokens

```
const[0,5] [[6,7] name[7,10] ,[10,11] name[12,15] =[16,17] null[18,22] ,[22,23] name[24,29] =[30,31] null[32,36] ][36,37] =[38,39] name[40,43] ;[43,44] name[45,46] =[47,48] ([49,50] [[50,51] name[51,52] =[52,53] num[53,54] ,[54,55] ][55,56] )[56,57] =>[58,60] num[61,62] const[63,68] {[69,70] name[71,79] ,[79,80] ...[81,84] name[84,89] }[90,91] =[92,93] this[94,98] .[98,99] name[99,104] const[106,111] {[112,113] name[114,118] :[118,119] {[120,121] name[122,131] ,[131,132] name[133,141] }[142,143] }[144,145] =[146,147] this[148,152] .[152,153] name[153,158] ;[158,159] const[161,166] {[167,168] name[171,175] :[175,176] {[177,178] name[179,184] ,[184,185] name[186,190] }[191,192] ,[192,193] name[196,208] :[208,209] {[210,211] name[212,219] :[219,220] {[221,222] name[223,229] :[229,230] name[231,247] ,[247,248] name[249,257] :[257,258] name[259,270] }[271,272] }[273,274] }[275,276] =[277,278] name[279,283] ;[283,284] function[286,294] name[295,296] ([296,297] {[297,298] name[299,303] :[303,304] {[305,306] name[307,311] }[312,313] }[314,315] )[315,316] {[317,318] }[318,319] const[321,326] name[327,340] =[341,342] function[343,351] ([351,352] {[352,353] name[356,360] :[360,361] {[362,363] name[364,369] ,[369,370] name[371,375] }[376,377] ,[377,378] name[381,393] :[393,394] {[395,396] name[397,404] :[404,405] {[406,407] name[408,414] :[414,415] name[416,432] ,[432,433] name[434,442] :[442,443] name[444,455] }[456,457] }[458,459] ,[459,460] }[461,462] )[462,463] {[464,465] return[468,474] }[475,476] ;[476,477] const[479,484] {[485,486] name[487,488] ,[488,489] name[490,491] ,[491,492] name[493,494] ,[494,495] name[496,497] :[497,498] {[499,500] name[501,502] }[503,504] }[505,506] =[507,508] name[509,519] ;[519,520] try[522,525] {[526,527] comment[530,537|532,537|530,532]// }[538,539] catch[540,545] ([546,547] {[547,548] name[549,553] :[553,554] {[555,556] name[557,564] }[565,566] }[566,567] )[567,568] {[569,570] comment[573,580|575,580|573,575]// }[581,582] try[584,587] {[588,589] comment[592,599|594,599|592,594]// }[600,601] catch[602,607] ([608,609] {[609,610] name[611,615] :[615,616] {[617,618] name[619,626] :[626,627] {[628,629] name[630,636] }[637,638] }[638,639] }[639,640] )[640,641] {[642,643] comment[646,653|648,653|646,648]// }[654,655] const[657,662] name[663,666] =[667,668] {[669,670] name[673,677] ([677,678] name[678,680] ,[680,681] {[682,683] name[684,688] :[688,689] {[690,691] name[692,697] }[698,699] }[700,701] )[701,702] {[703,704] return[709,715] name[716,718] +/-[719,720] name[721,726] ;[726,727] }[730,731] ,[731,732] }[733,734] ;[734,735] class[737,742] name[743,744] {[745,746] name[749,753] ([753,754] name[754,756] ,[756,757] {[758,759] name[760,764] :[764,765] {[766,767] name[768,773] }[774,775] }[776,777] )[777,778] {[779,780] return[785,791] name[792,794] +/-[795,796] name[797,802] ;[802,803] }[806,807] }[808,809] end=810
```

## parses: tree

```
Program[0,810] sourceType="module"
  body[0]: VariableDeclaration[0,44] kind="const"
    declarations: VariableDeclarator[6,43]
      id: ArrayPattern[6,37]
        elements[0]: Identifier[7,10] name="one"
        elements[1]: AssignmentPattern[12,22]
          left: Identifier[12,15] name="two"
          right: Literal[18,22] raw="null"
        elements[2]: AssignmentPattern[24,36]
          left: Identifier[24,29] name="three"
          right: Literal[32,36] raw="null"
      init: Identifier[40,43] name="arr"
  body[1]: ExpressionStatement[45,62]
    expression: AssignmentExpression[45,62] operator="="
      left: Identifier[45,46] name="a"
      right: ArrowFunctionExpression[49,62] expression
        params: ArrayPattern[50,56]
          elements: AssignmentPattern[51,54]
            left: Identifier[51,52] name="s"
            right: Literal[53,54] value=1 raw="1"
        body: Literal[61,62] value=1 raw="1"
  body[2]: VariableDeclaration[63,104] kind="const"
    declarations: VariableDeclarator[69,104]
      id: ObjectPattern[69,91]
        properties[0]: Property[71,79] shorthand kind="init"
          key: Identifier[71,79] name="children"
          value: Identifier[71,79] name="children"
        properties[1]: RestElement[81,89]
          argument: Identifier[84,89] name="props"
      init: MemberExpression[94,104]
        object: ThisExpression[94,98]
        property: Identifier[99,104] name="props"
  body[3]: VariableDeclaration[106,159] kind="const"
    declarations: VariableDeclarator[112,158]
      id: ObjectPattern[112,145]
        properties: Property[114,143] kind="init"
          key: Identifier[114,118] name="user"
          value: ObjectPattern[120,143]
            properties[0]: Property[122,131] shorthand kind="init"
              key: Identifier[122,131] name="firstName"
              value: Identifier[122,131] name="firstName"
            properties[1]: Property[133,141] shorthand kind="init"
              key: Identifier[133,141] name="lastName"
              value: Identifier[133,141] name="lastName"
      init: MemberExpression[148,158]
        object: ThisExpression[148,152]
        property: Identifier[153,158] name="props"
  body[4]: VariableDeclaration[161,284] kind="const"
    declarations: VariableDeclarator[167,283]
      id: ObjectPattern[167,276]
        properties[0]: Property[171,192] kind="init"
          key: Identifier[171,175] name="name"
          value: ObjectPattern[177,192]
            properties[0]: Property[179,184] shorthand kind="init"
              key: Identifier[179,184] name="first"
              value: Identifier[179,184] name="first"
            properties[1]: Property[186,190] shorthand kind="init"
              key: Identifier[186,190] name="last"
              value: Identifier[186,190] name="last"
        properties[1]: Property[196,274] kind="init"
          key: Identifier[196,208] name="organisation"
          value: ObjectPattern[210,274]
            properties: Property[212,272] kind="init"
              key: Identifier[212,219] name="address"
              value: ObjectPattern[221,272]
                properties[0]: Property[223,247] kind="init"
                  key: Identifier[223,229] name="street"
                  value: Identifier[231,247] name="orgStreetAddress"
                properties[1]: Property[249,270] kind="init"
                  key: Identifier[249,257] name="postcode"
                  value: Identifier[259,270] name="orgPostcode"
      init: Identifier[279,283] name="user"
  body[5]: FunctionDeclaration[286,319]
    id: Identifier[295,296] name="f"
    params: ObjectPattern[297,315]
      properties: Property[299,313] kind="init"
        key: Identifier[299,303] name="data"
        value: ObjectPattern[305,313]
          properties: Property[307,311] shorthand kind="init"
            key: Identifier[307,311] name="name"
            value: Identifier[307,311] name="name"
    body: BlockStatement[317,319]
  body[6]: VariableDeclaration[321,477] kind="const"
    declarations: VariableDeclarator[327,476]
      id: Identifier[327,340] name="UserComponent"
      init: FunctionExpression[343,476]
        params: ObjectPattern[352,462]
          properties[0]: Property[356,377] kind="init"
            key: Identifier[356,360] name="name"
            value: ObjectPattern[362,377]
              properties[0]: Property[364,369] shorthand kind="init"
                key: Identifier[364,369] name="first"
                value: Identifier[364,369] name="first"
              properties[1]: Property[371,375] shorthand kind="init"
                key: Identifier[371,375] name="last"
                value: Identifier[371,375] name="last"
          properties[1]: Property[381,459] kind="init"
            key: Identifier[381,393] name="organisation"
            value: ObjectPattern[395,459]
              properties: Property[397,457] kind="init"
                key: Identifier[397,404] name="address"
                value: ObjectPattern[406,457]
                  properties[0]: Property[408,432] kind="init"
                    key: Identifier[408,414] name="street"
                    value: Identifier[416,432] name="orgStreetAddress"
                  properties[1]: Property[434,455] kind="init"
                    key: Identifier[434,442] name="postcode"
                    value: Identifier[444,455] name="orgPostcode"
        body: BlockStatement[464,476]
          body: ReturnStatement[468,474]
  body[7]: VariableDeclaration[479,520] kind="const"
    declarations: VariableDeclarator[485,519]
      id: ObjectPattern[485,506]
        properties[0]: Property[487,488] shorthand kind="init"
          key: Identifier[487,488] name="a"
          value: Identifier[487,488] name="a"
        properties[1]: Property[490,491] shorthand kind="init"
          key: Identifier[490,491] name="b"
          value: Identifier[490,491] name="b"
        properties[2]: Property[493,494] shorthand kind="init"
          key: Identifier[493,494] name="c"
          value: Identifier[493,494] name="c"
        properties[3]: Property[496,504] kind="init"
          key: Identifier[496,497] name="d"
          value: ObjectPattern[499,504]
            properties: Property[501,502] shorthand kind="init"
              key: Identifier[501,502] name="e"
              value: Identifier[501,502] name="e"
      init: Identifier[509,519] name="someObject"
  body[8]: TryStatement[522,582]
    block: BlockStatement[526,539]
    handler: CatchClause[540,582]
      param: ObjectPattern[547,567]
        properties: Property[549,566] kind="init"
          key: Identifier[549,553] name="data"
          value: ObjectPattern[555,566]
            properties: Property[557,564] shorthand kind="init"
              key: Identifier[557,564] name="message"
              value: Identifier[557,564] name="message"
      body: BlockStatement[569,582]
  body[9]: TryStatement[584,655]
    block: BlockStatement[588,601]
    handler: CatchClause[602,655]
      param: ObjectPattern[609,640]
        properties: Property[611,639] kind="init"
          key: Identifier[611,615] name="data"
          value: ObjectPattern[617,639]
            properties: Property[619,638] kind="init"
              key: Identifier[619,626] name="message"
              value: ObjectPattern[628,638]
                properties: Property[630,636] shorthand kind="init"
                  key: Identifier[630,636] name="errors"
                  value: Identifier[630,636] name="errors"
      body: BlockStatement[642,655]
  body[10]: VariableDeclaration[657,735] kind="const"
    declarations: VariableDeclarator[663,734]
      id: Identifier[663,666] name="obj"
      init: ObjectExpression[669,734]
        properties: Property[673,731] method kind="init"
          key: Identifier[673,677] name="func"
          value: FunctionExpression[677,731]
            params[0]: Identifier[678,680] name="id"
            params[1]: ObjectPattern[682,701]
              properties: Property[684,699] kind="init"
                key: Identifier[684,688] name="blog"
                value: ObjectPattern[690,699]
                  properties: Property[692,697] shorthand kind="init"
                    key: Identifier[692,697] name="title"
                    value: Identifier[692,697] name="title"
            body: BlockStatement[703,731]
              body: ReturnStatement[709,727]
                argument: BinaryExpression[716,726] operator="+"
                  left: Identifier[716,718] name="id"
                  right: Identifier[721,726] name="title"
  body[11]: ClassDeclaration[737,809]
    id: Identifier[743,744] name="A"
    body: ClassBody[745,809]
      body: MethodDefinition[749,807] kind="method"
        key: Identifier[749,753] name="func"
        value: FunctionExpression[753,807]
          params[0]: Identifier[754,756] name="id"
          params[1]: ObjectPattern[758,777]
            properties: Property[760,775] kind="init"
              key: Identifier[760,764] name="blog"
              value: ObjectPattern[766,775]
                properties: Property[768,773] shorthand kind="init"
                  key: Identifier[768,773] name="title"
                  value: Identifier[768,773] name="title"
          body: BlockStatement[779,807]
            body: ReturnStatement[785,803]
              argument: BinaryExpression[792,802] operator="+"
                left: Identifier[792,794] name="id"
                right: Identifier[797,802] name="title"
```

## prints {"mode":"beautify"}: code

```
const [one, two = null, three = null] = arr;
a = ([s = 1]) => 1;
const { children, ...props } = this.props;
const { user: { firstName, lastName } } = this.props;
const {
  name: { first, last },
  organisation: { address: { street: orgStreetAddress, postcode: orgPostcode } }
} =
  user;
function f({ data: { name } }) {}
const UserComponent =
  function(
    {
      name: { first, last },
      organisation: {
        address: { street: orgStreetAddress, postcode: orgPostcode }
      }
    }
  ) {
    return;
  };
const { a, b, c, d: { e } } = someObject;
try {} catch ({ data: { message } }) {}
try {} catch ({ data: { message: { errors } } }) {}
const obj =
  {
    func(id, { blog: { title } }) {
      return id + title;
    }
  };
class A {
  func(id, { blog: { title } }) {
    return id + title;
  }
}
```

## prints {"mode":"minify"}: code

```
const[one,two=null,three=null]=arr;a=([s=1])=>1;const{children,...props}=this.props;const{user:{firstName,lastName}}=this.props;const{name:{first,last},organisation:{address:{street:orgStreetAddress,postcode:orgPostcode}}}=user;function f({data:{name}}){}const UserComponent=function({name:{first,last},organisation:{address:{street:orgStreetAddress,postcode:orgPostcode}}}){return};const{a,b,c,d:{e}}=someObject;try{}catch({data:{message}}){}try{}catch({data:{message:{errors}}}){}const obj={func(id,{blog:{title}}){return id+title}};class A{func(id,{blog:{title}}){return id+title}}
```

## prints {"mode":"copy"}: code

```
const [one, two = null, three = null] = arr;
a = ([s=1,]) => 1
const { children, ...props } = this.props

const { user: { firstName, lastName } } = this.props;

const {
  name: { first, last },
  organisation: { address: { street: orgStreetAddress, postcode: orgPostcode } }
} = user;

function f({ data: { name } }) {}

const UserComponent = function({
  name: { first, last },
  organisation: { address: { street: orgStreetAddress, postcode: orgPostcode } },
}) {
  return
};

const { a, b, c, d: { e } } = someObject;

try {
  // code
} catch ({ data: { message }}) {
  // code
}

try {
  // code
} catch ({ data: { message: { errors }}}) {
  // code
}

const obj = {
  func(id, { blog: { title } }) {
    return id + title;
  },
};

class A {
  func(id, { blog: { title } }) {
    return id + title;
  }
}

```
