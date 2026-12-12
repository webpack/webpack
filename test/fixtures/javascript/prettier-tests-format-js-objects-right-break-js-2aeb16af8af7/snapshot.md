## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] string[18,58|19,57]="aldkfkladfskladklsfkladklfkaldfadfkdaf" +/-[59,60] string[63,105|64,104]="adlfasdklfkldsklfakldsfkladsfkadsfladsfa" +/-[106,107] string[110,154|111,153]="dflkadfkladsfklkadlfkladlfkadklfjadlfdfdaf" ;[154,155] const[157,162] name[163,164] =[165,166] {[167,168] name[171,178] :[178,179] string[180,220|181,219]="aldkfkladfskladklsfkladklfkaldfadfkdaf" +/-[221,222] string[227,269|228,268]="adlfasdklfkldsklfakldsfkladsfkadsfladsfa" +/-[270,271] string[276,320|277,319]="dflkadfkladsfklkadlfkladlfkadklfjadlfdfdaf" }[321,322] ;[322,323] name[325,358] =[359,360] this[363,367] .[367,368] name[368,373] .[373,374] name[374,382] ==/!=/===/!==[383,386] name[387,405] .[405,406] name[406,414] ;[414,415] const[417,422] name[423,424] =[425,426] {[427,428] name[431,464] :[464,465] this[470,474] .[474,475] name[475,480] .[480,481] name[481,489] ==/!=/===/!==[490,493] name[494,512] .[512,513] name[513,521] ,[521,522] }[523,524] ;[524,525] end=526
```

## parses: tree

```
Program[0,526] sourceType="module"
  body[0]: VariableDeclaration[0,155] kind="const"
    declarations: VariableDeclarator[6,154]
      id: Identifier[6,13] name="blablah"
      init: BinaryExpression[18,154] operator="+"
        left: BinaryExpression[18,105] operator="+"
          left: Literal[18,58] value="aldkfkladfskladklsfkladklfkaldfadfkdaf" raw="\"aldkfkladfskladklsfkladklfkaldfadfkdaf\""
          right: Literal[63,105] value="adlfasdklfkldsklfakldsfkladsfkadsfladsfa" raw="\"adlfasdklfkldsklfakldsfkladsfkadsfladsfa\""
        right: Literal[110,154] value="dflkadfkladsfklkadlfkladlfkadklfjadlfdfdaf" raw="\"dflkadfkladsfklkadlfkladlfkadklfjadlfdfdaf\""
  body[1]: VariableDeclaration[157,323] kind="const"
    declarations: VariableDeclarator[163,322]
      id: Identifier[163,164] name="k"
      init: ObjectExpression[167,322]
        properties: Property[171,320] kind="init"
          key: Identifier[171,178] name="blablah"
          value: BinaryExpression[180,320] operator="+"
            left: BinaryExpression[180,269] operator="+"
              left: Literal[180,220] value="aldkfkladfskladklsfkladklfkaldfadfkdaf" raw="\"aldkfkladfskladklsfkladklfkaldfadfkdaf\""
              right: Literal[227,269] value="adlfasdklfkldsklfakldsfkladsfkadsfladsfa" raw="\"adlfasdklfkldsklfakldsfkladsfkadsfladsfa\""
            right: Literal[276,320] value="dflkadfkladsfklkadlfkladlfkadklfjadlfdfdaf" raw="\"dflkadfkladsfklkadlfkladlfkadklfjadlfdfdaf\""
  body[2]: ExpressionStatement[325,415]
    expression: AssignmentExpression[325,414] operator="="
      left: Identifier[325,358] name="somethingThatsAReallyLongPropName"
      right: BinaryExpression[363,414] operator="==="
        left: MemberExpression[363,382]
          object: MemberExpression[363,373]
            object: ThisExpression[363,367]
            property: Identifier[368,373] name="props"
          property: Identifier[374,382] name="cardType"
        right: MemberExpression[387,414]
          object: Identifier[387,405] name="AwesomizerCardEnum"
          property: Identifier[406,414] name="SEEFIRST"
  body[3]: VariableDeclaration[417,525] kind="const"
    declarations: VariableDeclarator[423,524]
      id: Identifier[423,424] name="o"
      init: ObjectExpression[427,524]
        properties: Property[431,521] kind="init"
          key: Identifier[431,464] name="somethingThatsAReallyLongPropName"
          value: BinaryExpression[470,521] operator="==="
            left: MemberExpression[470,489]
              object: MemberExpression[470,480]
                object: ThisExpression[470,474]
                property: Identifier[475,480] name="props"
              property: Identifier[481,489] name="cardType"
            right: MemberExpression[494,521]
              object: Identifier[494,512] name="AwesomizerCardEnum"
              property: Identifier[513,521] name="SEEFIRST"
```

## prints {"mode":"beautify"}: code

```
const blablah =
  "aldkfkladfskladklsfkladklfkaldfadfkdaf" +
  "adlfasdklfkldsklfakldsfkladsfkadsfladsfa" +
  "dflkadfkladsfklkadlfkladlfkadklfjadlfdfdaf";
const k =
  {
    blablah: "aldkfkladfskladklsfkladklfkaldfadfkdaf" +
      "adlfasdklfkldsklfakldsfkladsfkadsfladsfa" +
      "dflkadfkladsfklkadlfkladlfkadklfjadlfdfdaf"
  };
somethingThatsAReallyLongPropName =
  this.props.cardType === AwesomizerCardEnum.SEEFIRST;
const o =
  {
    somethingThatsAReallyLongPropName: this.props.cardType ===
      AwesomizerCardEnum.SEEFIRST
  };
```

## prints {"mode":"minify"}: code

```
const blablah="aldkfkladfskladklsfkladklfkaldfadfkdaf"+"adlfasdklfkldsklfakldsfkladsfkadsfladsfa"+"dflkadfkladsfklkadlfkladlfkadklfjadlfdfdaf";const k={blablah:"aldkfkladfskladklsfkladklfkaldfadfkdaf"+"adlfasdklfkldsklfakldsfkladsfkadsfladsfa"+"dflkadfkladsfklkadlfkladlfkadklfjadlfdfdaf"};somethingThatsAReallyLongPropName=this.props.cardType===AwesomizerCardEnum.SEEFIRST;const o={somethingThatsAReallyLongPropName:this.props.cardType===AwesomizerCardEnum.SEEFIRST};
```

## prints {"mode":"copy"}: code

```
const blablah =
  "aldkfkladfskladklsfkladklfkaldfadfkdaf" +
  "adlfasdklfkldsklfakldsfkladsfkadsfladsfa" +
  "dflkadfkladsfklkadlfkladlfkadklfjadlfdfdaf";

const k = {
  blablah: "aldkfkladfskladklsfkladklfkaldfadfkdaf" +
    "adlfasdklfkldsklfakldsfkladsfkadsfladsfa" +
    "dflkadfkladsfklkadlfkladlfkadklfjadlfdfdaf"
};

somethingThatsAReallyLongPropName =
  this.props.cardType === AwesomizerCardEnum.SEEFIRST;

const o = {
  somethingThatsAReallyLongPropName:
    this.props.cardType === AwesomizerCardEnum.SEEFIRST,
};

```
