import HeaderBox from "@/components/HeaderBox";
import RightSideBar from "@/components/RightSideBar";
import TotalBalanceBox from "@/components/TotalBalanceBox";

export default function Home() {
  const loggedIn = {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com"
  };

  return (
    <section className="home">
      <div className="home-content">
        <header className="home-header">
          <HeaderBox 
            type="greeting"
            title="Welcome to the Home Page"
            user={loggedIn?.firstName || 'Gues'}
            subText="Please sign in to continue"
          />

          <TotalBalanceBox 
            accounts = {[]}
            totalBanks = {1}
            totalCurrentBalance = {1250.25}
          />
        </header>

        Recent Transactions
      </div>

      <RightSideBar 
        user={loggedIn}
        transactions={[]}
        banks={[{ $id: 'bank1' }, { $id: 'bank2' }]}
      />
    </section>
  );
}